import { useEffect, type ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { useGameMotion } from './useGameMotion';

// iPhones ignore taps on anything fully transparent, so the fade starts just above that.
const tappableOpacity = 0.02;

type FadeInProps = {
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** Fades a screen in when it opens. It can be tapped from the first moment. */
export function FadeIn({ style, children }: FadeInProps) {
  const { enter } = useGameMotion();
  const opacity = useSharedValue(enter === 0 ? 1 : tappableOpacity);

  useEffect(() => {
    opacity.set(withTiming(1, { duration: enter }));
  }, [enter, opacity]);

  const fadeInStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return <Animated.View style={[styles.fill, style, fadeInStyle]}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
