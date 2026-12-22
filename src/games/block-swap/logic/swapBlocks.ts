import { areTouching } from './areTouching';
import type { Board } from './board.types';

/** Returns a new Board with the two Blocks swapped, or the same Board if they do not touch. */
export function swapBlocks(board: Board, positionA: number, positionB: number): Board {
  if (!areTouching(board, positionA, positionB)) return board;

  const blocks = [...board.blocks];
  [blocks[positionA], blocks[positionB]] = [blocks[positionB], blocks[positionA]];
  return { ...board, blocks };
}
