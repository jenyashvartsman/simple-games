import { memo, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { useGameMotion } from '@/shared/motion/useGameMotion';

import type { BlockColor } from '../logic/board.types';
import { BlockFace } from './BlockFace';

const pickedScale = 1.12;
const fadedOpacity = 0.35;

type BlockProps = {
  color: BlockColor;
  /** Counted from 0. Between two places while it is dragged. */
  row: number;
  column: number;
  /** Width of the Block and the gap around it. */
  cellWidth: number;
  gap: number;
  isPicked: boolean;
  /** Follows the finger at once, instead of sliding. */
  isDragged: boolean;
  /** Whether the picked Block cannot swap with this one. */
  isFaded: boolean;
};

/** What a Block looks like. It slides when its place changes; BlockButton handles the taps. */
export const Block = memo(function Block({
  color,
  row,
  column,
  cellWidth,
  gap,
  isPicked,
  isDragged,
  isFaded,
}: BlockProps) {
  const { swap, pickUp } = useGameMotion();
  const shownRow = useSharedValue(row);
  const shownColumn = useSharedValue(column);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    const timing = { duration: swap, easing: Easing.inOut(Easing.ease) };
    shownRow.set(isDragged ? row : withTiming(row, timing));
    shownColumn.set(isDragged ? column : withTiming(column, timing));
  }, [row, column, isDragged, swap, shownRow, shownColumn]);

  useEffect(() => {
    const timing = { duration: pickUp, easing: Easing.inOut(Easing.ease) };
    scale.set(withTiming(isPicked ? pickedScale : 1, timing));
    opacity.set(withTiming(isFaded ? fadedOpacity : 1, timing));
  }, [isPicked, isFaded, pickUp, scale, opacity]);

  // Only the place in the grid is animated, so turning the phone resizes the board at once.
  const motionStyle = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    transform: [
      { translateX: shownColumn.get() * cellWidth },
      { translateY: shownRow.get() * cellWidth },
      { scale: scale.get() },
    ],
  }));

  return (
    <Animated.View
      style={[
        styles.block,
        { width: cellWidth, height: cellWidth, padding: gap, zIndex: isPicked ? 1 : 0 },
        motionStyle,
      ]}
    >
      <BlockFace color={color} />
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  block: { position: 'absolute', top: 0, left: 0 },
});
