import type { Board } from './board.types';

/** Solved when every row is a single color, or every column is a single color. */
export function isBoardSolved({ size, blocks }: Board): boolean {
  const rowsMatch = blocks.every(
    (block, position) => block.color === blocks[position - (position % size)].color,
  );
  const columnsMatch = blocks.every(
    (block, position) => block.color === blocks[position % size].color,
  );
  return rowsMatch || columnsMatch;
}
