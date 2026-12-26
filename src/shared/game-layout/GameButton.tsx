import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { AppButton } from '../components/AppButton';
import { Heading } from '../components/AppText';
import { colors, radii } from '../theme/theme';
import type { GameLayoutSizes } from './useGameLayout';

type GameButtonProps = {
  layout: GameLayoutSizes;
  label: string;
  /** Leave out for the yellow button that moves the child on. */
  backgroundColor?: string;
  height?: number;
  labelSize?: number;
  isDisabled?: boolean;
  /** Its place among its neighbors, such as `flex`. */
  placeStyle?: StyleProp<ViewStyle>;
  onPress: () => void;
};

/** The large buttons on the Game screen, such as Start over and Done. */
export function GameButton({
  layout: { button },
  label,
  backgroundColor,
  height = button.playing,
  labelSize = button.labelSize,
  isDisabled,
  placeStyle,
  onPress,
}: GameButtonProps) {
  return (
    <AppButton
      label={label}
      isDisabled={isDisabled}
      onPress={onPress}
      onDark
      placeStyle={placeStyle}
      style={[
        styles.button,
        { minHeight: height, backgroundColor: backgroundColor ?? colors.primary },
      ]}
    >
      <Heading
        accessibilityRole="none"
        numberOfLines={1}
        style={[
          styles.label,
          { fontSize: labelSize, color: backgroundColor ? colors.textOnDark : colors.ink },
        ]}
      >
        {label}
      </Heading>
    </AppButton>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radii.md,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Grandstander sits high in its line, so this centers it.
  label: { paddingTop: 6 },
});
