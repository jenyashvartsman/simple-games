import { useEffect, useRef, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { GameTopBar } from '@/shared/components/GameTopBar';
import { isUsingKeyboard } from '@/shared/components/isUsingKeyboard';
import { useGameMotion } from '@/shared/motion/useGameMotion';

import type { PlayProps } from '../../game.types';
import { finishThePictureColors } from '../finishThePictureColors';
import { findPictureLevel } from '../finishThePictureLevels';
import { finishThePictureText } from '../finishThePictureText';
import { useFinishThePictureSession } from '../state/useFinishThePictureSession';
import { FinishedPanel } from './FinishedPanel';
import { PlayingPanel } from './PlayingPanel';
import { Sheet } from './Sheet';
import { useFinishThePictureLayout } from './useFinishThePictureLayout';

/** In ms. A second tap on Done this soon would land on the button that takes its place. */
const doubleTapTime = 400;

export function FinishThePicturePlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const { pictures, guide, whatToDraw } = findPictureLevel(level);
  const session = useFinishThePictureSession(pictures, onFinish);
  const { picture, pictureNumber, pictureCount, lines, isDrawing, stars, isFinished } = session;
  const isPictureFinished = stars !== null;
  const screen = useFinishThePictureLayout();
  const { isSideBySide } = screen;
  const { enter } = useGameMotion();

  const scrollArea = useRef<ComponentRef<typeof ScrollView>>(null);
  const sheet = useRef<ComponentRef<typeof View>>(null);
  const shouldFocusSheet = useRef(false);
  const doneAt = useRef(0);

  const { play: text, finished } = finishThePictureText;

  // Android and browsers announce the live region below; iPhones have no live regions.
  const news = stars && `${finished.cheer(stars)} ${finished.stars(stars)}`;
  useEffect(() => {
    if (Platform.OS !== 'ios' || !news) return;
    AccessibilityInfo.announceForAccessibilityWithOptions(news, { queue: true });
  }, [news]);

  // Everything fits, unless the device uses very large text. Then bring the result into view.
  useEffect(() => {
    const animated = enter > 0;
    if (isPictureFinished) scrollArea.current?.scrollToEnd({ animated });
    else scrollArea.current?.scrollTo({ y: 0, animated });
  }, [isPictureFinished, enter]);

  // The button just used is gone, so keyboard focus moves to the Sheet, just before the new ones.
  useEffect(() => {
    if (shouldFocusSheet.current) sheet.current?.focus();
    shouldFocusSheet.current = false;
  }, [isPictureFinished]);

  const finishPicture = () => {
    shouldFocusSheet.current = isUsingKeyboard();
    doneAt.current = Date.now();
    session.finishPicture();
  };
  const unlessDoubleTap = (move: () => void) => () => {
    if (Date.now() - doneAt.current < doubleTapTime) return;
    shouldFocusSheet.current = isUsingKeyboard();
    move();
  };

  return (
    <View style={styles.playArea}>
      <View style={screen.topBarPadding}>
        <GameTopBar
          status={level.name}
          isPlain
          count={{
            text: text.pictureCount(pictureNumber, pictureCount),
            label: text.pictureCountLabel(pictureNumber, pictureCount),
          }}
          onStop={onStop}
        />
      </View>
      <ScrollView
        ref={scrollArea}
        alwaysBounceVertical={false}
        scrollEnabled={!isDrawing}
        contentContainerStyle={[
          styles.content,
          screen.contentPadding,
          isSideBySide
            ? [styles.contentSideBySide, { columnGap: screen.columnGap }]
            : { gap: screen.spaceBelowSheet },
        ]}
      >
        <Sheet
          ref={sheet}
          picture={picture}
          guide={guide}
          lines={lines}
          isPictureFinished={isPictureFinished}
          {...screen.sheet}
          onStartLine={session.startLine}
          onExtendLine={session.extendLine}
          onEndLine={session.endLine}
        />
        <View
          accessibilityLiveRegion="polite"
          style={[styles.panel, isSideBySide ? styles.panelBeside : styles.panelBelow]}
        >
          {stars === null ? (
            <PlayingPanel
              whatToDraw={whatToDraw}
              hasLines={lines.length > 0}
              screen={screen}
              onUndo={session.undoLine}
              onDone={finishPicture}
            />
          ) : (
            <FinishedPanel
              stars={stars}
              isFinished={isFinished}
              nextLevel={nextLevel}
              screen={screen}
              onNextPicture={unlessDoubleTap(session.nextPicture)}
              onDrawAgain={unlessDoubleTap(session.drawAgain)}
              onNextLevel={unlessDoubleTap(onNextLevel)}
              onAllGames={unlessDoubleTap(onAllGames)}
              onPlayAgain={unlessDoubleTap(session.playAgain)}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  playArea: { flex: 1, backgroundColor: finishThePictureColors.background },
  content: { flexGrow: 1, alignItems: 'center' },
  contentSideBySide: { flexDirection: 'row', justifyContent: 'center' },
  panel: { justifyContent: 'center' },
  panelBelow: { flexGrow: 1, alignSelf: 'stretch' },
  // With the widest Sheet and gap, this fills the 1100 the Game screen may use.
  panelBeside: { flexShrink: 1, flexGrow: 1, flexBasis: 0, maxWidth: 480 },
});
