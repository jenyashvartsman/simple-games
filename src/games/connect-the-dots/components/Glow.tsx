import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { sheetSize } from '@/shared/art/sheetSize';
import { useGameMotion } from '@/shared/motion/useGameMotion';

import { connectTheDotsColors } from '../connectTheDotsColors';
import type { Dot } from '../logic/dot.types';

/** Width on the Sheet, and how far it shrinks and grows. */
const glowWidth = 36;
const smallest = 0.75;
const largest = 1.15;

type GlowProps = { nextDot: Dot; sheetWidth: number };

/** Shows where the Next Dot is. */
export function Glow({ nextDot: [x, y], sheetWidth }: GlowProps) {
  const { glow } = useGameMotion();
  const size = useSharedValue(glow === 0 ? 1 : smallest);

  useEffect(() => {
    if (glow === 0) {
      size.set(1);
      return;
    }
    const grow = withTiming(largest, { duration: glow, easing: Easing.inOut(Easing.ease) });
    size.set(smallest);
    size.set(withRepeat(grow, -1, true));
  }, [glow, size]);

  const glowStyle = useAnimatedStyle(() => ({ transform: [{ scale: size.get() }] }));
  const scale = sheetWidth / sheetSize;
  const width = glowWidth * scale;

  return (
    <Animated.View
      style={[
        styles.glow,
        {
          left: x * scale - width / 2,
          top: y * scale - width / 2,
          width,
          height: width,
          borderRadius: width / 2,
        },
        glowStyle,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  glow: { position: 'absolute', backgroundColor: connectTheDotsColors.glow },
});
