import { StyleSheet, View } from 'react-native';

import { GameTopBar } from '@/shared/components/GameTopBar';
import { spaceUnit } from '@/shared/theme/theme';

import type { PlayProps } from '../../game.types';
import { connectTheDotsColors } from '../connectTheDotsColors';

/** Temporary: Task 016 makes the game playable. */
export function ConnectTheDotsPlay({ level, onStop }: PlayProps) {
  return (
    <View style={styles.playArea}>
      <GameTopBar status={level.name} isPlain onStop={onStop} />
    </View>
  );
}

const styles = StyleSheet.create({
  playArea: { flex: 1, padding: spaceUnit * 5, backgroundColor: connectTheDotsColors.background },
});
