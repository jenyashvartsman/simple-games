import { isPuzzleSolved } from './isPuzzleSolved';
import { moveBetweenPlaces } from './moveBetweenPlaces';
import type { Puzzle } from './puzzle.types';

/**
 * Puts a Number in the chosen Place, or takes it back with null. A Number that was already in
 * that Place goes where the dropped one came from.
 */
export function dropNumber(puzzle: Puzzle, number: number, toIndex: number | null): Puzzle {
  const { answer } = puzzle;
  const oldIndex = answer.numbers.indexOf(number);
  const fromIndex = oldIndex === -1 ? null : oldIndex;
  if (isPuzzleSolved(puzzle) || fromIndex === toIndex) return puzzle;

  const numbers = moveBetweenPlaces(answer.numbers, number, fromIndex, toIndex);
  return { ...puzzle, answer: { ...answer, numbers } };
}
