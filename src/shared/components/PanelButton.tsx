import { StyleSheet } from 'react-native';

import { colors, layout, spaceUnit } from '../theme/theme';
import { AppButton } from './AppButton';
import { Body } from './AppText';

type PanelButtonProps = {
  label: string;
  backgroundColor: string;
  sidePadding?: number;
  minHeight?: number;
  onPress: () => void;
};

/** The small filled button shown during play, such as Hint or Start over. */
export function PanelButton({
  label,
  backgroundColor,
  sidePadding = spaceUnit * 7,
  minHeight = layout.minTouchTarget,
  onPress,
}: PanelButtonProps) {
  return (
    <AppButton
      label={label}
      onPress={onPress}
      onDark
      style={[styles.button, { minHeight, paddingHorizontal: sidePadding, backgroundColor }]}
    >
      <Body weight="heavy" style={styles.label}>
        {label}
      </Body>
    </AppButton>
  );
}

const styles = StyleSheet.create({
  button: { borderRadius: 24, justifyContent: 'center' },
  label: { fontSize: 19, color: colors.textOnDark },
});
