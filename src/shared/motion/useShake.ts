import { useEffect } from 'react';
import {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { useGameMotion } from './useGameMotion';

/** Where the view goes during one shake, in px to the side. */
const shakeStops = [-8, 8, -8, 8, 0];

/**
 * Style for an animated view that shakes once for each wrong answer. `answer` must be a new object
 * whenever it changes, so that a second wrong answer right after the first shakes too.
 */
export function useShake(isWrong: boolean, answer: object) {
  const { shake } = useGameMotion();
  const shift = useSharedValue(0);

  useEffect(() => {
    if (!isWrong || shake === 0) {
      shift.set(0);
      return;
    }
    const duration = shake / shakeStops.length;
    shift.set(withSequence(...shakeStops.map((stop) => withTiming(stop, { duration }))));
  }, [isWrong, answer, shake, shift]);

  return useAnimatedStyle(() => ({ transform: [{ translateX: shift.get() }] }));
}
