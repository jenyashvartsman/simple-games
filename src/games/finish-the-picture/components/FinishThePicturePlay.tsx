import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GameTopBar } from '@/shared/components/GameTopBar';
import { spaceUnit } from '@/shared/theme/theme';

import type { PlayProps } from '../../game.types';
import { finishThePictureColors } from '../finishThePictureColors';

/** Temporary: Task 013 adds the drawing. */
export function FinishThePicturePlay({ level, onStop }: PlayProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.playArea,
        {
          paddingTop: insets.top + spaceUnit * 5,
          paddingLeft: insets.left + spaceUnit * 4,
          paddingRight: insets.right + spaceUnit * 4,
        },
      ]}
    >
      <GameTopBar status={level.name} isPlain onStop={onStop} />
    </View>
  );
}

const styles = StyleSheet.create({
  playArea: { flex: 1, backgroundColor: finishThePictureColors.background },
});
