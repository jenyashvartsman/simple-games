import { Pressable, StyleSheet } from 'react-native';

import { colors } from '../theme/theme';
import { Body } from './AppText';
import { useFocusRing } from './useFocusRing';

type PlayAgainButtonProps = {
  /** Such as "Play again" or "Draw it again". */
  label: string;
  textSize?: number;
  onPress: () => void;
};

/** The text-only button below the main one at the end of a level. */
export function PlayAgainButton({ label, textSize = 18, onPress }: PlayAgainButtonProps) {
  const { focusRingStyle, focusHandlers } = useFocusRing(true);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      {...focusHandlers}
      style={[styles.button, focusRingStyle]}
    >
      <Body weight="heavy" style={[styles.label, { fontSize: textSize }]}>
        {label}
      </Body>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  label: { color: colors.textOnDark },
});
