import type { Maze, Square } from './maze.types';

/** The Cheese is always in the last Square, at the bottom right. */
export function isCheeseFound({ size }: Maze, mouseSquare: Square): boolean {
  return mouseSquare === size * size - 1;
}
