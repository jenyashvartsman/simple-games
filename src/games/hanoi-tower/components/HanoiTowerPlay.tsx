import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GameTopBar } from '@/shared/components/GameTopBar';
import { spaceUnit } from '@/shared/theme/theme';

import type { PlayProps } from '../../game.types';
import { hanoiTowerColors } from '../hanoiTowerColors';

/** Temporary: Task 020 makes the game playable. */
export function HanoiTowerPlay({ level, onStop }: PlayProps) {
  return (
    <SafeAreaView style={styles.playArea}>
      <View style={styles.topBar}>
        <GameTopBar status={level.name} isPlain onStop={onStop} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  playArea: { flex: 1, backgroundColor: hanoiTowerColors.background },
  topBar: { padding: spaceUnit * 4 },
});
