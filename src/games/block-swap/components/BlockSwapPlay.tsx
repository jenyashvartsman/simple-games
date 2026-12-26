import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { GameTopBar } from '@/shared/components/GameTopBar';
import { useGameMotion } from '@/shared/motion/useGameMotion';
import { colors, spaceUnit } from '@/shared/theme/theme';

import type { PlayProps } from '../../game.types';
import { findBoardSize } from '../blockSwapLevels';
import { blockSwapText } from '../blockSwapText';
import { useBlockSwapSession } from '../state/useBlockSwapSession';
import { Board } from './Board';
import { PlayingPanel } from './PlayingPanel';
import { SolvedPanel } from './SolvedPanel';
import { useBlockSwapLayout } from './useBlockSwapLayout';

export function BlockSwapPlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const boardSize = findBoardSize(level);
  const session = useBlockSwapSession(boardSize, onFinish);
  const { board, pickedPosition, moves, isSolved } = session;
  const [isBlockHeld, setIsBlockHeld] = useState(false);
  const { isWide, isRoomy, boardWidth, columnGap, topBarPadding, contentPadding } =
    useBlockSwapLayout(boardSize);
  const { enter } = useGameMotion();
  const scrollArea = useRef<ComponentRef<typeof ScrollView>>(null);

  const { play, solved } = blockSwapText;
  const hint = pickedPosition === null ? play.dragHint : play.swapHint;
  const announcement = isSolved ? `${solved.title} ${solved.result(moves)}` : hint;

  // Android and browsers announce the live region below; iPhones have no live regions.
  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    AccessibilityInfo.announceForAccessibilityWithOptions(announcement, { queue: true });
  }, [announcement]);

  // On a short screen the result is below the board, so bring it into view.
  useEffect(() => {
    const animated = enter > 0;
    if (isSolved) scrollArea.current?.scrollToEnd({ animated });
    else scrollArea.current?.scrollTo({ y: 0, animated });
  }, [isSolved, enter]);

  return (
    <View style={styles.playArea}>
      <View style={topBarPadding}>
        <GameTopBar status={play.moves(moves)} onStop={onStop} />
      </View>
      <ScrollView
        ref={scrollArea}
        alwaysBounceVertical={false}
        scrollEnabled={!isBlockHeld}
        contentContainerStyle={[
          styles.content,
          contentPadding,
          isWide && [styles.contentWide, { columnGap }],
        ]}
      >
        <Board
          board={board}
          pickedPosition={pickedPosition}
          isSolved={isSolved}
          width={boardWidth}
          isWide={isWide}
          onTapBlock={session.tapBlock}
          onStartDrag={session.putDownBlock}
          onDragBlock={session.dragBlock}
          onHold={setIsBlockHeld}
        />
        <View
          accessibilityLiveRegion="polite"
          style={[styles.panel, isWide ? styles.panelWide : styles.panelStacked]}
        >
          {isSolved ? (
            <SolvedPanel
              moves={moves}
              isRoomy={isRoomy}
              nextLevel={nextLevel}
              onNextLevel={onNextLevel}
              onAllGames={onAllGames}
              onPlayAgain={session.playAgain}
            />
          ) : (
            <PlayingPanel hint={hint} onStartOver={session.startOver} />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  playArea: { flex: 1, backgroundColor: colors.ink },
  content: { flexGrow: 1, alignItems: 'center', gap: spaceUnit * 3 },
  contentWide: { flexDirection: 'row', justifyContent: 'center' },
  panel: { justifyContent: 'center' },
  panelStacked: { flexGrow: 1, alignSelf: 'stretch' },
  // With the widest board and gap, this fills the 1100 the Game screen may use.
  panelWide: { flexShrink: 1, flexGrow: 1, maxWidth: 480 },
});
