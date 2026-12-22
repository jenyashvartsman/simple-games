import { StyleSheet, View } from 'react-native';

import { colors } from '@/shared/theme/theme';

import { blockSwapText } from '../blockSwapText';
import { areTouching } from '../logic/areTouching';
import type { Board as BoardState } from '../logic/board.types';
import { Block } from './Block';
import { BlockButton } from './BlockButton';

type BoardProps = {
  board: BoardState;
  pickedPosition: number | null;
  isSolved: boolean;
  width: number;
  isWide: boolean;
  onTapBlock: (position: number) => void;
};

/** Measured in the mockup, which has a board of every size. */
function boardSpacing(size: number, isWide: boolean) {
  if (isWide) {
    return { padding: 14, borderRadius: size <= 7 ? 40 : 28, gap: size <= 6 ? 6 : 3 };
  }
  if (size >= 8) return { padding: 5, borderRadius: 16, gap: 1 };
  return { padding: 10, borderRadius: 30, gap: size <= 5 ? 4 : 2 };
}

export function Board({ board, pickedPosition, isSolved, width, isWide, onTapBlock }: BoardProps) {
  const { size, blocks } = board;
  const { padding, borderRadius, gap } = boardSpacing(size, isWide);
  const cellWidth = (width - padding * 2) / size;

  const canSwapWithPicked = (position: number) =>
    pickedPosition === null ||
    pickedPosition === position ||
    areTouching(board, pickedPosition, position);

  // Always drawn in the same order, so a Block that moves keeps its place in the list and can slide.
  const blocksById = blocks
    .map((block, position) => ({ ...block, position }))
    .sort((blockA, blockB) => blockA.id - blockB.id);

  return (
    <View
      role="group"
      aria-label={blockSwapText.play.board(size)}
      style={[styles.board, { width, height: width, padding, borderRadius }]}
    >
      <View style={styles.grid}>
        <View aria-hidden style={[StyleSheet.absoluteFill, styles.blocks]}>
          {blocksById.map(({ id, color, position }) => (
            <Block
              key={id}
              color={color}
              row={Math.floor(position / size)}
              column={position % size}
              cellWidth={cellWidth}
              gap={gap}
              isPicked={position === pickedPosition}
              isFaded={!canSwapWithPicked(position)}
            />
          ))}
        </View>
        {blocks.map(({ color }, position) => (
          <BlockButton
            key={position}
            color={color}
            position={position}
            boardSize={size}
            cellWidth={cellWidth}
            isPicked={position === pickedPosition}
            isDisabled={isSolved}
            onTap={onTapBlock}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  board: { backgroundColor: colors.board },
  grid: { flex: 1 },
  blocks: { pointerEvents: 'none' },
});
