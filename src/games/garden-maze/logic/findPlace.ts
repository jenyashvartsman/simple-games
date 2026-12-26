import type { MazeSize, Square } from './maze.types';

/** The row and column of a Square, counted from 0 at the top left. */
export function findPlace({ columns }: MazeSize, square: Square) {
  return { row: Math.floor(square / columns), column: square % columns };
}
