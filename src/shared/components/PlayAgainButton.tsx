import { StyleSheet } from 'react-native';

import { colors } from '../theme/theme';
import { AppButton } from './AppButton';
import { Body } from './AppText';

type PlayAgainButtonProps = {
  /** Such as "Play again" or "Draw it again". */
  label: string;
  textSize?: number;
  onPress: () => void;
};

/** The text-only button below the main one at the end of a level. */
export function PlayAgainButton({ label, textSize = 18, onPress }: PlayAgainButtonProps) {
  return (
    <AppButton label={label} onPress={onPress} onDark style={styles.button}>
      <Body weight="heavy" style={[styles.label, { fontSize: textSize }]}>
        {label}
      </Body>
    </AppButton>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  label: { color: colors.textOnDark },
});
