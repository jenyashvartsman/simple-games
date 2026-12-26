import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { useGameMotion } from '../motion/useGameMotion';
import { usePressFeedback } from '../motion/usePressFeedback';
import { notReadyOpacity } from '../theme/theme';
import { chosenState } from './chosenState';
import { useFocusRing } from './useFocusRing';

type AppButtonProps = {
  /** Read by screen readers. */
  label: string;
  onPress: () => void;
  /** Whether it is on a dark background, for the focus ring. */
  onDark?: boolean;
  /** Fades the button while it cannot be used yet. */
  isDisabled?: boolean;
  /** Only for buttons that can be chosen, such as levels. */
  isChosen?: boolean;
  /** Cards are large, so they move less. */
  size?: 'button' | 'card';
  /** The button's place among its neighbors, such as `flex`. */
  placeStyle?: StyleProp<ViewStyle>;
  /** How the button looks. */
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** The base of every visible button: press feedback, color fades, focus ring and label. */
export function AppButton({
  label,
  onPress,
  onDark,
  isDisabled = false,
  isChosen,
  size,
  placeStyle,
  style,
  children,
}: AppButtonProps) {
  const { press, pickUp } = useGameMotion();
  const { pressStyle, pressHandlers } = usePressFeedback(size);
  const { focusRingStyle, focusHandlers } = useFocusRing(onDark);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      {...(isChosen !== undefined && chosenState(isChosen))}
      disabled={isDisabled}
      onPress={onPress}
      {...pressHandlers}
      {...focusHandlers}
      style={[styles.tapArea, placeStyle]}
    >
      <Animated.View
        style={[
          styles.face,
          style,
          { opacity: isDisabled ? notReadyOpacity : 1 },
          focusRingStyle,
          pressStyle,
          {
            transitionProperty: ['transform', 'backgroundColor', 'opacity'],
            transitionDuration: [press, pickUp, pickUp],
          },
        ]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // The ring is drawn around the face instead. Without a style, browsers add their own.
  tapArea: { outlineStyle: 'solid', outlineWidth: 0 },
  face: { flexGrow: 1 },
});
