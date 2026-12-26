import { findPlace } from './findPlace';
import type { MazeSize, Neighbor, Square } from './maze.types';

/** The Squares that touch this one, whether or not a Wall is in between. */
export function findNeighbors(size: MazeSize, square: Square): Neighbor[] {
  const { columns, rows } = size;
  const { row, column } = findPlace(size, square);

  const neighbors: Neighbor[] = [];
  if (row > 0) neighbors.push({ direction: 'up', square: square - columns });
  if (column > 0) neighbors.push({ direction: 'left', square: square - 1 });
  if (column < columns - 1) neighbors.push({ direction: 'right', square: square + 1 });
  if (row < rows - 1) neighbors.push({ direction: 'down', square: square + columns });
  return neighbors;
}
