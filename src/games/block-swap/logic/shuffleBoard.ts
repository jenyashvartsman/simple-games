import { blockColors } from '@/shared/theme/theme';

import type { Block, Board } from './board.types';
import { isBoardSolved } from './isBoardSolved';

/** Creates a random Board that uses the first `size` Block Colors and is not solved yet. */
export function shuffleBoard(size: number): Board {
  const sortedBlocks: Block[] = blockColors
    .slice(0, size)
    .flatMap(({ name }) => Array.from({ length: size }, () => name))
    .map((color, id) => ({ id, color }));

  let board: Board;
  do {
    board = { size, blocks: inRandomOrder(sortedBlocks) };
  } while (isBoardSolved(board));
  return board;
}

/** Fisher–Yates shuffle: every order is equally likely. */
function inRandomOrder(blocks: readonly Block[]): Block[] {
  const shuffled = [...blocks];
  for (let last = shuffled.length - 1; last > 0; last--) {
    const picked = Math.floor(Math.random() * (last + 1));
    [shuffled[last], shuffled[picked]] = [shuffled[picked], shuffled[last]];
  }
  return shuffled;
}
