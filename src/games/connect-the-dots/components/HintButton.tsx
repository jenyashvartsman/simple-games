import { StyleSheet } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { Body } from '@/shared/components/AppText';
import type { GameLayoutSizes } from '@/shared/game-layout/useGameLayout';
import { colors, layout as sizes, radii } from '@/shared/theme/theme';

import { connectTheDotsColors } from '../connectTheDotsColors';
import { connectTheDotsText } from '../connectTheDotsText';

type HintButtonProps = { layout: GameLayoutSizes; onHint: () => void };

export function HintButton({ layout: { isWide, isShort }, onHint }: HintButtonProps) {
  const { hint } = connectTheDotsText.play;
  return (
    <AppButton
      label={hint}
      onPress={onHint}
      onDark
      placeStyle={!isWide && styles.centered}
      style={[styles.button, { minHeight: isWide && !isShort ? 72 : sizes.minTouchTarget }]}
    >
      <Body weight="heavy" style={styles.label}>
        {hint}
      </Body>
    </AppButton>
  );
}

const styles = StyleSheet.create({
  centered: { alignSelf: 'center' },
  button: {
    borderRadius: radii.md,
    paddingHorizontal: 36,
    backgroundColor: connectTheDotsColors.hintButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontSize: 22, color: colors.textOnDark },
});
