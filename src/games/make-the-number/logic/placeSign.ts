import type { Puzzle, Sign } from './puzzle.types';

/** Puts a Sign in the first empty Place for one. The same Sign can be used many times. */
export function placeSign(puzzle: Puzzle, sign: Sign): Puzzle {
  const { answer } = puzzle;
  const firstEmpty = answer.signs.indexOf(null);
  if (firstEmpty === -1) return puzzle;

  const signs = [...answer.signs];
  signs[firstEmpty] = sign;
  return { ...puzzle, answer: { ...answer, signs } };
}
