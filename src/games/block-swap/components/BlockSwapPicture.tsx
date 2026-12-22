import { StyleSheet, View } from 'react-native';

import { colors, radii, spaceUnit } from '@/shared/theme/theme';

/** Placeholder: an empty board. Task 003 draws the real picture. */
export function BlockSwapPicture() {
  return (
    <View style={styles.background}>
      <View style={styles.board} />
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spaceUnit * 6,
    backgroundColor: colors.ink,
  },
  board: {
    height: '80%',
    maxWidth: '100%',
    aspectRatio: 1,
    borderRadius: radii.lg,
    backgroundColor: colors.board,
  },
});
