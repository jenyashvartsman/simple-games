import { findNeighbors } from './findNeighbors';
import type { Maze, Passage, Square } from './maze.types';

/**
 * Creates a random Maze with exactly one route between any two Squares.
 * It grows from the first Square into unreached ones, and backs up when it is stuck. Each Passage
 * reaches one new Square, so every Square is reached and there are no loops.
 */
export function growMaze(size: number): Maze {
  const passages: Passage[] = [];
  const reached = new Set<Square>([0]);
  const trail: Square[] = [0];

  while (trail.length > 0) {
    const square = trail[trail.length - 1];
    const unreached = findNeighbors(size, square).filter((next) => !reached.has(next.square));

    if (unreached.length === 0) {
      trail.pop();
      continue;
    }

    const { square: next } = unreached[Math.floor(Math.random() * unreached.length)];
    passages.push([Math.min(square, next), Math.max(square, next)]);
    reached.add(next);
    trail.push(next);
  }

  return { size, passages };
}
