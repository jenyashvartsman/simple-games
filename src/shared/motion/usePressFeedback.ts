import { useState } from 'react';
import { Platform } from 'react-native';

import { pressScales } from '../theme/theme';
import { useGameMotion } from './useGameMotion';

/** Browsers would skip the reaction to a quick tap, so they start at once and hold it for a moment. */
const webPressTiming = Platform.OS === 'web' ? { delayPressIn: 0, delayPressOut: 80 } : {};

/**
 * Makes a button shrink while it is pressed, and grow a little under the mouse. Give
 * `pressHandlers` to the Pressable, and `pressStyle` to an `Animated.View` inside it: the area
 * that can be tapped must not shrink, or taps on its edge are lost.
 */
export function usePressFeedback(size: keyof typeof pressScales = 'button') {
  const { press } = useGameMotion();
  const [isPressed, setIsPressed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const { pressed, hovered } = pressScales[size];
  const reaction = isPressed ? pressed : isHovered ? hovered : 1;
  // No duration means that the device asks for reduced motion.
  const scale = press === 0 ? 1 : reaction;

  return {
    pressStyle: {
      transform: [{ scale }],
      transitionProperty: 'transform',
      transitionDuration: press,
      transitionTimingFunction: 'ease-out',
    } as const,
    pressHandlers: {
      ...webPressTiming,
      onPressIn: () => setIsPressed(true),
      onPressOut: () => setIsPressed(false),
      onHoverIn: () => setIsHovered(Platform.OS === 'web'),
      onHoverOut: () => setIsHovered(false),
    },
  };
}
