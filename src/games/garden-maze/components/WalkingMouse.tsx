import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg from 'react-native-svg';

import { useGameMotion } from '@/shared/motion/useGameMotion';

import { gardenMazeText } from '../gardenMazeText';
import { findPlace } from '../logic/findPlace';
import type { MazeSize, Square } from '../logic/maze.types';
import { Mouse } from './Mouse';
import { findShortSide, type SquareSize } from './useGardenMazeLayout';

type WalkingMouseProps = {
  trail: readonly [Square, ...Square[]];
  mazeSize: MazeSize;
  squareSize: SquareSize;
};

/**
 * The Mouse in its Square. It moves along its trail, not straight to the new Square, so it never
 * cuts through a Wall when the child taps quickly.
 */
export function WalkingMouse({ trail, mazeSize, squareSize }: WalkingMouseProps) {
  const { mouseStep } = useGameMotion();
  const lastStep = trail.length - 1;
  /** How far along the trail the Mouse is shown. */
  const shownStep = useSharedValue(lastStep);

  useEffect(() => {
    const isAtStart = lastStep === 0;
    const timing = { duration: mouseStep, easing: Easing.inOut(Easing.ease) };
    shownStep.set(isAtStart ? 0 : withTiming(lastStep, timing));
  }, [lastStep, mouseStep, shownStep]);

  const places = trail.map((square) => findPlace(mazeSize, square));
  const walkStyle = useAnimatedStyle(() => {
    // Start over makes the trail shorter just before the shown step follows.
    const step = Math.min(shownStep.get(), places.length - 1);
    const from = places[Math.floor(step)];
    const to = places[Math.ceil(step)];
    const share = step - Math.floor(step);
    return {
      transform: [
        { translateX: (from.column + (to.column - from.column) * share) * squareSize.width },
        { translateY: (from.row + (to.row - from.row) * share) * squareSize.height },
      ],
    };
  });

  const { row, column } = places[lastStep];

  return (
    <Animated.View
      role="img"
      aria-label={gardenMazeText.play.mouse(row + 1, column + 1)}
      style={[
        styles.mouse,
        { ...squareSize, padding: findShortSide(squareSize) * 0.05 },
        walkStyle,
      ]}
    >
      <Svg aria-hidden width="100%" height="100%" viewBox="-70 -66 134 116">
        <Mouse />
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  mouse: { position: 'absolute', top: 0, left: 0, pointerEvents: 'none' },
});
