import { useEffect, useRef, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { GameTopBar } from '@/shared/components/GameTopBar';
import { useGameMotion } from '@/shared/motion/useGameMotion';

import type { PlayProps } from '../../game.types';
import { gardenMazeColors } from '../gardenMazeColors';
import { findMazeSize } from '../gardenMazeLevels';
import { gardenMazeText } from '../gardenMazeText';
import { useGardenMazeSession } from '../state/useGardenMazeSession';
import { FoundPanel } from './FoundPanel';
import { Maze } from './Maze';
import { PlayingPanel } from './PlayingPanel';
import { useGardenMazeLayout } from './useGardenMazeLayout';

export function GardenMazePlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const { maze, trail, isFound, step, startOver, playAgain } = useGardenMazeSession(
    findMazeSize(level),
    onFinish,
  );
  const { isWide, isRoomy, mazeWidth, columnGap, frame, topBarPadding, contentPadding } =
    useGardenMazeLayout();
  const { enter } = useGameMotion();
  const scrollArea = useRef<ComponentRef<typeof ScrollView>>(null);

  // Android and browsers announce the live region below; iPhones have no live regions.
  useEffect(() => {
    if (Platform.OS !== 'ios' || !isFound) return;
    AccessibilityInfo.announceForAccessibilityWithOptions(gardenMazeText.found.title, {
      queue: true,
    });
  }, [isFound]);

  // On a short screen the result is below the Maze, so bring it into view.
  useEffect(() => {
    const animated = enter > 0;
    if (isFound) scrollArea.current?.scrollToEnd({ animated });
    else scrollArea.current?.scrollTo({ y: 0, animated });
  }, [isFound, enter]);

  return (
    <View style={styles.playArea}>
      <View style={topBarPadding}>
        <GameTopBar status={level.name} isPlain onStop={onStop} />
      </View>
      <ScrollView
        ref={scrollArea}
        alwaysBounceVertical={false}
        contentContainerStyle={[
          styles.content,
          contentPadding,
          isWide && [styles.contentWide, { columnGap }],
        ]}
      >
        <Maze
          maze={maze}
          trail={trail}
          isFound={isFound}
          width={mazeWidth}
          {...frame}
          onStep={step}
        />
        <View
          accessibilityLiveRegion="polite"
          style={[styles.panel, isWide ? styles.panelWide : styles.panelStacked]}
        >
          {isFound ? (
            <FoundPanel
              isRoomy={isRoomy}
              nextLevel={nextLevel}
              onNextLevel={onNextLevel}
              onAllGames={onAllGames}
              onPlayAgain={playAgain}
            />
          ) : (
            <PlayingPanel onStartOver={startOver} />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  playArea: { flex: 1, backgroundColor: gardenMazeColors.night },
  content: { flexGrow: 1, alignItems: 'center', gap: 14 },
  contentWide: { flexDirection: 'row', justifyContent: 'center' },
  panel: { justifyContent: 'center' },
  panelStacked: { flexGrow: 1, alignSelf: 'stretch' },
  // With the widest Maze and gap, this fills the 1100 the Game screen may use.
  panelWide: { flexShrink: 1, flexGrow: 1, maxWidth: 480 },
});
