import type { Square } from './maze.types';

/** The row and column of a Square, counted from 0 at the top left. */
export function findPlace(size: number, square: Square) {
  return { row: Math.floor(square / size), column: square % size };
}
