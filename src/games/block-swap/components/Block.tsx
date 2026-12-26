import { memo, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { useGameMotion } from '@/shared/motion/useGameMotion';
import { blockColors } from '@/shared/theme/theme';

import type { BlockColor } from '../logic/board.types';
import { BlockFace } from './BlockFace';
import type { BlockShape, Cell } from './useBlockSwapLayout';

const pickedScale = 1.06;
const fadedOpacity = 0.35;

type BlockProps = {
  color: BlockColor;
  /** Counted from 0. Between two places while it is dragged. */
  row: number;
  column: number;
  /** Size of the Block with the gap around it. */
  cell: Cell;
  shape: BlockShape;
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
  cell,
  shape,
  isPicked,
  isDragged,
  isFaded,
}: BlockProps) {
  const { swap, pickUp } = useGameMotion();
  const { gap, cornerRadius, edge, facePadding } = shape;
  const blockColor = blockColors.find(({ name }) => name === color);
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
      { translateX: shownColumn.get() * cell.width },
      { translateY: shownRow.get() * cell.height },
      { scale: scale.get() },
    ],
  }));

  return (
    <Animated.View
      style={[styles.block, { ...cell, padding: gap, zIndex: isPicked ? 1 : 0 }, motionStyle]}
    >
      {/* The body fills the place, whatever its shape. The face keeps its own. */}
      <View
        style={[
          styles.edge,
          { borderRadius: cornerRadius, paddingBottom: edge, backgroundColor: blockColor?.edge },
        ]}
      >
        <View
          style={[
            styles.body,
            {
              borderRadius: cornerRadius,
              padding: facePadding,
              backgroundColor: blockColor?.face,
            },
          ]}
        >
          <BlockFace color={color} />
        </View>
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  block: { position: 'absolute', top: 0, left: 0 },
  edge: { flex: 1 },
  body: { flex: 1 },
});
