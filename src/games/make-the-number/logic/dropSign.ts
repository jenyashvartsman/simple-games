import { isPuzzleSolved } from './isPuzzleSolved';
import { moveBetweenPlaces } from './moveBetweenPlaces';
import type { Puzzle, Sign } from './puzzle.types';

/**
 * Puts a Sign in the chosen Place, or takes it back with null. `fromIndex` is the Place it was
 * dragged from, or null for one of the Signs to pick from, because a Sign can be used many times.
 */
export function dropSign(
  puzzle: Puzzle,
  sign: Sign,
  fromIndex: number | null,
  toIndex: number | null,
): Puzzle {
  // With only one Sign, the Signs stay where they are.
  if (isPuzzleSolved(puzzle) || puzzle.signs.length === 1 || fromIndex === toIndex) return puzzle;

  const { answer } = puzzle;
  const signs = moveBetweenPlaces(answer.signs, sign, fromIndex, toIndex);
  return { ...puzzle, answer: { ...answer, signs } };
}
