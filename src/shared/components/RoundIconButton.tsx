import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { colors, layout } from '../theme/theme';
import { AppButton } from './AppButton';

type RoundIconButtonProps = {
  /** Read by screen readers, since the button shows only an icon. */
  label: string;
  icon: ReactNode;
  onPress: () => void;
  onDark?: boolean;
  /** White, unless the game gives a dark one. */
  backgroundColor?: string;
};

export function RoundIconButton({
  label,
  icon,
  onPress,
  onDark,
  backgroundColor = colors.surface,
}: RoundIconButtonProps) {
  return (
    <AppButton
      label={label}
      onPress={onPress}
      onDark={onDark}
      placeStyle={styles.place}
      style={[styles.button, { backgroundColor }]}
    >
      {icon}
    </AppButton>
  );
}

const styles = StyleSheet.create({
  // Without a width, the area that can be tapped would fill the row.
  place: { width: layout.minTouchTarget },
  button: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    borderRadius: layout.minTouchTarget / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
