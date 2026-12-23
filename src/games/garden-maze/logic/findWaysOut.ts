import { findNeighbors } from './findNeighbors';
import type { Maze, Neighbor, Square } from './maze.types';

/** The touching Squares that a Passage leads to from this one. */
export function findWaysOut({ size, passages }: Maze, square: Square): Neighbor[] {
  return findNeighbors(size, square).filter((neighbor) =>
    passages.some(
      ([lower, higher]) =>
        lower === Math.min(square, neighbor.square) && higher === Math.max(square, neighbor.square),
    ),
  );
}
