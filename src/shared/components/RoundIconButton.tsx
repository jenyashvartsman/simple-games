import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors, layout } from '../theme/theme';
import { useFocusRing } from './useFocusRing';

type RoundIconButtonProps = {
  /** Read by screen readers, since the button shows only an icon. */
  label: string;
  icon: ReactNode;
  onPress: () => void;
  onDark?: boolean;
};

export function RoundIconButton({ label, icon, onPress, onDark }: RoundIconButtonProps) {
  const { focusRingStyle, focusHandlers } = useFocusRing(onDark);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      {...focusHandlers}
      style={[styles.button, focusRingStyle]}
    >
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    borderRadius: layout.minTouchTarget / 2,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
