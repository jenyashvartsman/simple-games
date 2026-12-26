import { memo } from 'react';
import { Pressable, StyleSheet, type GestureResponderEvent } from 'react-native';

import { chosenState } from '@/shared/components/chosenState';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { grabbingCursor, grabCursor } from '@/shared/drag/dragCursor';

import { blockSwapText } from '../blockSwapText';
import type { BlockColor } from '../logic/board.types';

type BlockButtonProps = {
  color: BlockColor;
  position: number;
  boardSize: number;
  cellWidth: number;
  isPicked: boolean;
  isDisabled: boolean;
  /** Whether any Block is dragged. */
  isDragging: boolean;
  onTap: (position: number) => void;
  /** A finger touched it, and may start to drag. */
  onGrab: (position: number, event: GestureResponderEvent) => boolean;
};

/**
 * The invisible button over one place on the Board, for taps, keyboard and screen readers. It stays still while Blocks slide below it, so
 * quick taps land where the Block is going, and screen readers go through the Board row by row.
 */
export const BlockButton = memo(function BlockButton({
  color,
  position,
  boardSize,
  cellWidth,
  isPicked,
  isDisabled,
  isDragging,
  onTap,
  onGrab,
}: BlockButtonProps) {
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const row = Math.floor(position / boardSize);
  const column = position % boardSize;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={blockSwapText.play.block(color, row + 1, column + 1)}
      {...chosenState(isPicked)}
      disabled={isDisabled}
      onPress={() => onTap(position)}
      onStartShouldSetResponderCapture={(event) => onGrab(position, event)}
      {...focusHandlers}
      style={[
        styles.button,
        {
          top: row * cellWidth,
          left: column * cellWidth,
          width: cellWidth,
          height: cellWidth,
          borderRadius: cellWidth * 0.22,
        },
        focusRingStyle,
        !isDisabled && (isDragging ? grabbingCursor : grabCursor),
      ]}
    />
  );
});

const styles = StyleSheet.create({
  button: { position: 'absolute' },
});
