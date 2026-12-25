import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { sheetSize } from '@/shared/art/sheetSize';
import { useGameMotion } from '@/shared/motion/useGameMotion';

import type { HiddenPicture } from '../hidden-pictures/hiddenPicture.types';

const outlineWidth = 9;
const startScale = 0.92;

/** The Hidden Picture colored in. It grows slightly as it appears. */
export function FoundPicture({ hiddenPicture }: { hiddenPicture: HiddenPicture }) {
  const { dots, color, lineColor, details } = hiddenPicture;
  const outline = `M${dots.map(([x, y]) => `${x} ${y}`).join('L')}Z`;

  const { reveal } = useGameMotion();
  const shown = useSharedValue(reveal === 0 ? 1 : 0);

  useEffect(() => {
    shown.set(withTiming(1, { duration: reveal }));
  }, [reveal, shown]);

  const revealStyle = useAnimatedStyle(() => ({
    opacity: shown.get(),
    transform: [{ scale: startScale + (1 - startScale) * shown.get() }],
  }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, revealStyle]}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${sheetSize} ${sheetSize}`}>
        <Path d={outline} fill={color} />
        {details}
        <Path
          d={outline}
          fill="none"
          stroke={lineColor}
          strokeWidth={outlineWidth}
          strokeLinejoin="round"
        />
      </Svg>
    </Animated.View>
  );
}
