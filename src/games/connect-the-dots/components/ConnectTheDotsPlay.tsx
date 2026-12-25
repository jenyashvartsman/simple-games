import { useEffect, useRef, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { GameTopBar } from '@/shared/components/GameTopBar';
import { isUsingKeyboard } from '@/shared/components/isUsingKeyboard';
import { useGameMotion } from '@/shared/motion/useGameMotion';

import type { PlayProps } from '../../game.types';
import { connectTheDotsColors } from '../connectTheDotsColors';
import { findDotsLevel } from '../connectTheDotsLevels';
import { connectTheDotsText } from '../connectTheDotsText';
import { useConnectTheDotsSession } from '../state/useConnectTheDotsSession';
import { FoundPanel } from './FoundPanel';
import { NextDotButton } from './NextDotButton';
import { PlayingPanel } from './PlayingPanel';
import { Sheet } from './Sheet';
import { useConnectTheDotsLayout } from './useConnectTheDotsLayout';

export function ConnectTheDotsPlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const { hiddenPictures, alwaysGlows } = findDotsLevel(level);
  const session = useConnectTheDotsSession(hiddenPictures, onFinish);
  const { hiddenPicture, pictureNumber, pictureCount, joined, finger, isFound, isFinished } =
    session;
  const { joinedCount, wrongDot, isHinted } = joined;
  const { dots } = hiddenPicture;
  const nextNumber = joinedCount + 1;
  const screen = useConnectTheDotsLayout();
  const { isSideBySide } = screen;
  const { enter } = useGameMotion();

  const scrollArea = useRef<ComponentRef<typeof ScrollView>>(null);
  const sheet = useRef<ComponentRef<typeof View>>(null);
  const nextDotButton = useRef<ComponentRef<typeof View>>(null);
  const shouldMoveFocus = useRef(false);

  const { play: text, found, hiddenPictures: pictureNames } = connectTheDotsText;
  const title = joinedCount === 0 ? text.start : text.findNumber(nextNumber);
  const message = wrongDot === null ? text.howToJoin : text.wrongDot(wrongDot + 1, nextNumber);
  const cheer = found.cheer(pictureNames[hiddenPicture.id]);

  // Android and browsers announce the live region below; iPhones have no live regions.
  const playingNews = wrongDot === null ? title : message;
  const news = isFound ? cheer : playingNews;
  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    AccessibilityInfo.announceForAccessibilityWithOptions(news, { queue: true });
  }, [news]);

  // Everything fits, unless the device uses very large text. Then bring the result into view.
  useEffect(() => {
    const animated = enter > 0;
    if (isFound) scrollArea.current?.scrollToEnd({ animated });
    else scrollArea.current?.scrollTo({ y: 0, animated });
  }, [isFound, enter]);

  // The button just used is gone, so keyboard focus moves to the found picture, just before the
  // Next button, or to the first Dot of a new one.
  useEffect(() => {
    if (shouldMoveFocus.current) (isFound ? sheet : nextDotButton).current?.focus();
    shouldMoveFocus.current = false;
  }, [isFound]);

  const keepingFocus = (move: () => void) => () => {
    shouldMoveFocus.current = isUsingKeyboard();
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
        scrollEnabled={finger === null}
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
          hiddenPicture={hiddenPicture}
          joined={joined}
          finger={finger}
          isFound={isFound}
          isGlowing={alwaysGlows || isHinted}
          {...screen.sheet}
          onTouch={session.touchSheet}
          onMoveFinger={session.moveFinger}
          onLiftFinger={session.liftFinger}
        >
          {!isFound && (
            <NextDotButton
              ref={nextDotButton}
              nextDot={dots[joinedCount]}
              label={text.nextDot(nextNumber, dots.length)}
              sheetWidth={screen.sheet.width}
              onJoin={keepingFocus(session.joinNextDot)}
            />
          )}
        </Sheet>
        <View
          accessibilityLiveRegion="polite"
          style={[styles.panel, isSideBySide ? styles.panelBeside : styles.panelBelow]}
        >
          {isFound ? (
            <FoundPanel
              cheer={cheer}
              isFinished={isFinished}
              nextLevel={nextLevel}
              screen={screen}
              onNextPicture={keepingFocus(session.nextPicture)}
              onDoAgain={keepingFocus(session.doAgain)}
              onNextLevel={onNextLevel}
              onAllGames={onAllGames}
              onPlayAgain={keepingFocus(session.playAgain)}
            />
          ) : (
            <PlayingPanel
              title={title}
              message={message}
              screen={screen}
              onHint={alwaysGlows ? undefined : session.giveHint}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  playArea: { flex: 1, backgroundColor: connectTheDotsColors.background },
  content: { flexGrow: 1, alignItems: 'center' },
  contentSideBySide: { flexDirection: 'row', justifyContent: 'center' },
  panel: { justifyContent: 'center' },
  panelBelow: { flexGrow: 1, alignSelf: 'stretch' },
  // With the widest Sheet and gap, this fills the 1100 the Game screen may use.
  panelBeside: { flexShrink: 1, flexGrow: 1, flexBasis: 0, maxWidth: 480 },
});
