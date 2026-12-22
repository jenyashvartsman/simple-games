import { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { chosenState } from '@/shared/components/chosenState';
import { useFocusRing } from '@/shared/components/useFocusRing';

import { blockSwapText } from '../blockSwapText';
import type { BlockColor } from '../logic/board.types';

type BlockButtonProps = {
  color: BlockColor;
  position: number;
  boardSize: number;
  cellWidth: number;
  isPicked: boolean;
  isDisabled: boolean;
  onTap: (position: number) => void;
};

/**
 * The invisible button over one place on the Board. It stays still while Blocks slide below it, so
 * quick taps land where the Block is going, and screen readers go through the Board row by row.
 */
export const BlockButton = memo(function BlockButton({
  color,
  position,
  boardSize,
  cellWidth,
  isPicked,
  isDisabled,
  onTap,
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
      ]}
    />
  );
});

const styles = StyleSheet.create({
  button: { position: 'absolute' },
});
