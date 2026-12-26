import { Pressable, StyleSheet } from 'react-native';

import { colors, layout, spaceUnit } from '../theme/theme';
import { Body } from './AppText';
import { useFocusRing } from './useFocusRing';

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
  const { focusRingStyle, focusHandlers } = useFocusRing(true);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      {...focusHandlers}
      style={[
        styles.button,
        { minHeight, paddingHorizontal: sidePadding, backgroundColor },
        focusRingStyle,
      ]}
    >
      <Body weight="heavy" style={styles.label}>
        {label}
      </Body>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { borderRadius: 24, justifyContent: 'center' },
  label: { fontSize: 19, color: colors.textOnDark },
});
