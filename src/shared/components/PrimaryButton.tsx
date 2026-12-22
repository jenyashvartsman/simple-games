import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors, radii, spaceUnit } from '../theme/theme';
import { useWideLayout } from '../theme/useWideLayout';
import { Heading } from './AppText';
import { useFocusRing } from './useFocusRing';

type PrimaryButtonProps = {
  label: string;
  icon?: ReactNode;
  onPress: () => void;
  onDark?: boolean;
};

export function PrimaryButton({ label, icon, onPress, onDark }: PrimaryButtonProps) {
  const isWide = useWideLayout();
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
      <Heading accessibilityRole="none" style={isWide ? styles.labelWide : styles.label}>
        {label}
      </Heading>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 76,
    borderRadius: radii.md,
    paddingHorizontal: spaceUnit * 8,
    paddingVertical: spaceUnit * 3,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spaceUnit * 4,
  },
  label: { fontSize: 32 },
  labelWide: { fontSize: 38 },
});
