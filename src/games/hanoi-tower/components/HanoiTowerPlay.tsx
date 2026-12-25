import { useEffect, useRef, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { GameTopBar } from '@/shared/components/GameTopBar';
import { isUsingKeyboard } from '@/shared/components/isUsingKeyboard';
import { useGameMotion } from '@/shared/motion/useGameMotion';

import type { PlayProps } from '../../game.types';
import { hanoiTowerColors } from '../hanoiTowerColors';
import { findRingCount } from '../hanoiTowerLevels';
import { hanoiTowerText } from '../hanoiTowerText';
import { countFewestMoves } from '../logic/countFewestMoves';
import type { Peg } from '../logic/tower.types';
import { useHanoiTowerSession } from '../state/useHanoiTowerSession';
import { MovedPanel } from './MovedPanel';
import { PlayingPanel } from './PlayingPanel';
import { Stand } from './Stand';
import { useHanoiTowerLayout } from './useHanoiTowerLayout';

export function HanoiTowerPlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const ringCount = findRingCount(level);
  const session = useHanoiTowerSession(ringCount, onFinish);
  const { moves, pickedUpRing, draggedTo, hint, isTooBig, isMoved } = session;
  const screen = useHanoiTowerLayout();
  const { isSideBySide } = screen;
  const { enter } = useGameMotion();

  const scrollArea = useRef<ComponentRef<typeof ScrollView>>(null);
  const stand = useRef<ComponentRef<typeof View>>(null);
  const firstPegButton = useRef<ComponentRef<typeof View>>(null);
  const shouldMoveFocus = useRef(false);

  const { play, moved } = hanoiTowerText;
  const findMessage = () => {
    if (isTooBig) return play.tooBig;
    if (pickedUpRing !== null && !draggedTo) return play.tapAnotherPeg;
    return hint ? play.followHint : play.dragTopRing;
  };
  const message = findMessage();
  const result = moved.result(moves, countFewestMoves(ringCount));

  // Android and browsers announce the live region below; iPhones have no live regions.
  const news = isMoved ? `${moved.title} ${result}` : message;
  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    AccessibilityInfo.announceForAccessibilityWithOptions(news, { queue: true });
  }, [news]);

  // Everything fits, unless the device uses very large text. Then bring the result into view.
  useEffect(() => {
    const animated = enter > 0;
    if (isMoved) scrollArea.current?.scrollToEnd({ animated });
    else scrollArea.current?.scrollTo({ y: 0, animated });
  }, [isMoved, enter]);

  // The button just used is gone, so keyboard focus moves to the moved Tower, just before the
  // Next button, or to the first Peg of a new one.
  useEffect(() => {
    if (shouldMoveFocus.current) (isMoved ? stand : firstPegButton).current?.focus();
    shouldMoveFocus.current = false;
  }, [isMoved]);

  const pressPeg = (peg: Peg) => {
    shouldMoveFocus.current = isUsingKeyboard();
    session.tapPeg(peg);
  };
  const playAgain = () => {
    shouldMoveFocus.current = isUsingKeyboard();
    session.startOver();
  };

  return (
    <View style={styles.playArea}>
      <View style={screen.topBarPadding}>
        <GameTopBar status={play.moves(moves)} isPlain onStop={onStop} />
      </View>
      <ScrollView
        ref={scrollArea}
        alwaysBounceVertical={false}
        scrollEnabled={draggedTo === null}
        contentContainerStyle={[
          styles.content,
          screen.contentPadding,
          isSideBySide
            ? [styles.contentSideBySide, { columnGap: screen.columnGap }]
            : { gap: screen.spaceBelowStand },
        ]}
      >
        <Stand
          ref={stand}
          firstPegButton={firstPegButton}
          session={session}
          size={screen.stand}
          onPressPeg={pressPeg}
        />
        <View
          accessibilityLiveRegion="polite"
          style={[styles.panel, { width: screen.panelWidth }, !isSideBySide && styles.panelBelow]}
        >
          {isMoved ? (
            <MovedPanel
              result={result}
              nextLevel={nextLevel}
              screen={screen}
              onNextLevel={onNextLevel}
              onAllGames={onAllGames}
              onPlayAgain={playAgain}
            />
          ) : (
            <PlayingPanel
              message={message}
              screen={screen}
              onHint={session.giveHint}
              onStartOver={session.startOver}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  playArea: { flex: 1, backgroundColor: hanoiTowerColors.background },
  content: { flexGrow: 1, alignItems: 'center' },
  contentSideBySide: { flexDirection: 'row', justifyContent: 'center' },
  panel: { justifyContent: 'center' },
  panelBelow: { flexGrow: 1 },
});
