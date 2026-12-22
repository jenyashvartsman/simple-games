import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GameTopBar } from '@/shared/components/GameTopBar';
import { colors, layout, radii, spaceUnit } from '@/shared/theme/theme';

import type { PlayProps } from '../../game.types';

/** Placeholder: an empty board. Task 004 makes the game playable. */
export function BlockSwapPlay({ level, onStop }: PlayProps) {
  return (
    <SafeAreaView style={styles.playArea}>
      <GameTopBar status={level.name} onStop={onStop} />
      <View style={styles.board} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  playArea: {
    flex: 1,
    padding: spaceUnit * 4,
    gap: spaceUnit * 9,
    backgroundColor: colors.ink,
  },
  board: {
    flex: 1,
    width: '100%',
    maxWidth: layout.gameMaxWidth,
    alignSelf: 'center',
    borderRadius: radii.lg,
    backgroundColor: colors.board,
  },
});
