import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { colors, radii, spaceUnit } from '../theme/theme';
import { useWideLayout } from '../theme/useWideLayout';
import { AppButton } from './AppButton';
import { Heading } from './AppText';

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

  return (
    <AppButton
      label={label}
      onPress={onPress}
      onDark={onDark}
      isDisabled={isDisabled}
      style={[styles.button, isWide && styles.buttonWide]}
    >
      {icon}
      <Heading accessibilityRole="none" style={isWide ? styles.labelWide : styles.label}>
        {label}
      </Heading>
    </AppButton>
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
  // Grandstander sits high in its line, so this centers it.
  label: { fontSize: 32, paddingTop: 6 },
  labelWide: { fontSize: 38, paddingTop: 6 },
});
