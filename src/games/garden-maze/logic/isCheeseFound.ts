import type { Maze, Square } from './maze.types';

export function isCheeseFound({ cheeseSquare }: Maze, mouseSquare: Square): boolean {
  return mouseSquare === cheeseSquare;
}
