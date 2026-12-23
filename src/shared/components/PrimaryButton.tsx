import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors, notReadyOpacity, radii, spaceUnit } from '../theme/theme';
import { useWideLayout } from '../theme/useWideLayout';
import { Heading } from './AppText';
import { useFocusRing } from './useFocusRing';

type PrimaryButtonProps = {
  label: string;
  icon?: ReactNode;
  onPress: () => void;
  onDark?: boolean;
  /** Fades the button while it cannot be used yet. */
  isDisabled?: boolean;
};

export function PrimaryButton({ label, icon, onPress, onDark, isDisabled }: PrimaryButtonProps) {
  const isWide = useWideLayout();
  const { focusRingStyle, focusHandlers } = useFocusRing(onDark);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={isDisabled}
      onPress={onPress}
      {...focusHandlers}
      style={[
        styles.button,
        isWide && styles.buttonWide,
        isDisabled && styles.notReady,
        focusRingStyle,
      ]}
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
  buttonWide: { minHeight: 88 },
  notReady: { opacity: notReadyOpacity },
  // Grandstander sits high in its line, so this centers it.
  label: { fontSize: 32, paddingTop: 6 },
  labelWide: { fontSize: 38, paddingTop: 6 },
});
