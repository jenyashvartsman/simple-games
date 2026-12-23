import { Pressable, StyleSheet, View } from 'react-native';

import { Body } from '@/shared/components/AppText';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors, layout, spaceUnit } from '@/shared/theme/theme';

import { wordMixColors } from '../wordMixColors';
import { wordMixText } from '../wordMixText';
import type { MessageLayout } from './useWordMixLayout';

type PlayingPanelProps = {
  isWrong: boolean;
  gap: number;
  message: MessageLayout;
  onHint: () => void;
};

export function PlayingPanel({ isWrong, gap, message, onHint }: PlayingPanelProps) {
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const { tapInOrder, notQuite, hint } = wordMixText.play;

  return (
    <View style={[styles.panel, { gap }]}>
      <Body weight="bold" style={[styles.message, message]}>
        {isWrong ? notQuite : tapInOrder}
      </Body>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={hint}
        onPress={onHint}
        {...focusHandlers}
        style={[styles.hint, focusRingStyle]}
      >
        <Body weight="heavy" style={styles.hintLabel}>
          {hint}
        </Body>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { alignItems: 'center' },
  message: { color: colors.textOnDark, textAlign: 'center' },
  hint: {
    minHeight: layout.minTouchTarget,
    paddingHorizontal: spaceUnit * 8,
    borderRadius: 24,
    backgroundColor: wordMixColors.place,
    justifyContent: 'center',
  },
  hintLabel: { fontSize: 19, color: colors.textOnDark },
});
