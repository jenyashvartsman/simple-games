import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg from 'react-native-svg';

import { Mirrored } from '@/shared/art/Mirrored';
import { sheetSize } from '@/shared/art/sheetSize';
import { useGameMotion } from '@/shared/motion/useGameMotion';

import type { Picture } from '../pictures/picture.types';

const startScale = 0.92;

/** The face and other Details of a finished Picture. They grow slightly as they appear. */
export function FinishedDetails({
  sideDetails,
  middleDetails,
}: Pick<Picture, 'sideDetails' | 'middleDetails'>) {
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
    <Animated.View style={[styles.details, revealStyle]}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${sheetSize} ${sheetSize}`}>
        {sideDetails}
        <Mirrored>{sideDetails}</Mirrored>
        {middleDetails}
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  details: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
});
