import { findPlace } from './findPlace';
import type { Direction, MazeSize, Square } from './maze.types';

/**
 * Which way a tap on the Maze points, seen from the Mouse, or null for a tap on the Mouse itself.
 * The tap is measured in Squares from the top left corner of the Maze.
 */
export function findTapDirection(
  size: MazeSize,
  mouseSquare: Square,
  tap: { x: number; y: number },
): Direction | null {
  const { row, column } = findPlace(size, mouseSquare);
  const right = tap.x - (column + 0.5);
  const down = tap.y - (row + 0.5);

  if (Math.max(Math.abs(right), Math.abs(down)) < 0.5) return null;
  if (Math.abs(right) > Math.abs(down)) return right > 0 ? 'right' : 'left';
  return down > 0 ? 'down' : 'up';
}
