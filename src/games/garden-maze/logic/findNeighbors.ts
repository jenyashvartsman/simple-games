import type { Neighbor, Square } from './maze.types';

/** The Squares that touch this one, whether or not a Wall is in between. */
export function findNeighbors(size: number, square: Square): Neighbor[] {
  const row = Math.floor(square / size);
  const column = square % size;

  const neighbors: Neighbor[] = [];
  if (row > 0) neighbors.push({ direction: 'up', square: square - size });
  if (column > 0) neighbors.push({ direction: 'left', square: square - 1 });
  if (column < size - 1) neighbors.push({ direction: 'right', square: square + 1 });
  if (row < size - 1) neighbors.push({ direction: 'down', square: square + size });
  return neighbors;
}
