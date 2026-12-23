import type { Puzzle } from './puzzle.types';

/** Puts a Number in the first empty Place for one. Does nothing if it is already in the Answer. */
export function placeNumber(puzzle: Puzzle, number: number): Puzzle {
  const { answer } = puzzle;
  const firstEmpty = answer.numbers.indexOf(null);
  if (firstEmpty === -1 || answer.numbers.includes(number)) return puzzle;

  const numbers = [...answer.numbers];
  numbers[firstEmpty] = number;
  return { ...puzzle, answer: { ...answer, numbers } };
}
