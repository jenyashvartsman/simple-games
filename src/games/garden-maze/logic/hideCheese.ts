import { findWaysOut } from './findWaysOut';
import type { Maze, Square } from './maze.types';

/** The Cheese is at least this share of the longest walk away, so it is never right next door. */
const minWalkShare = 0.5;

/** Picks a random Square for the Cheese, far enough from where the Mouse starts. */
export function hideCheese(maze: Pick<Maze, 'size' | 'passages'>, startSquare: Square): Square {
  const steps = countSteps(maze, startSquare);
  const longestWalk = Math.max(...steps.values());
  const farSquares = [...steps.keys()].filter(
    (square) => (steps.get(square) ?? 0) >= longestWalk * minWalkShare,
  );
  return farSquares[Math.floor(Math.random() * farSquares.length)];
}

/** How many Steps every Square is from the start. */
function countSteps(maze: Pick<Maze, 'size' | 'passages'>, startSquare: Square) {
  const steps = new Map<Square, number>([[startSquare, 0]]);
  // A Map also goes through the Squares added along the way, nearest first.
  for (const [square, count] of steps) {
    for (const way of findWaysOut(maze, square)) {
      if (!steps.has(way.square)) steps.set(way.square, count + 1);
    }
  }
  return steps;
}
