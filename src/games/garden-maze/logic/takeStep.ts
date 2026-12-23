import { findWaysOut } from './findWaysOut';
import type { Direction, Maze, Square } from './maze.types';

/** Returns the Square the Mouse is in after a Step, or the same Square if a Wall is in the way. */
export function takeStep(maze: Maze, mouseSquare: Square, direction: Direction): Square {
  const wayOut = findWaysOut(maze, mouseSquare).find((way) => way.direction === direction);
  return wayOut?.square ?? mouseSquare;
}
