import { isPuzzleSolved } from './isPuzzleSolved';
import type { Puzzle } from './puzzle.types';

/** Empties the Place of a Number. A solved Puzzle stays as it is. */
export function takeBackNumber(puzzle: Puzzle, numberIndex: number): Puzzle {
  if (isPuzzleSolved(puzzle)) return puzzle;

  const { answer } = puzzle;
  return {
    ...puzzle,
    answer: { ...answer, numbers: withEmptyPlace(answer.numbers, numberIndex) },
  };
}

/** Empties the Place of a Sign, unless the level has only one Sign. */
export function takeBackSign(puzzle: Puzzle, signIndex: number): Puzzle {
  if (isPuzzleSolved(puzzle) || puzzle.signs.length === 1) return puzzle;

  const { answer } = puzzle;
  return { ...puzzle, answer: { ...answer, signs: withEmptyPlace(answer.signs, signIndex) } };
}

function withEmptyPlace<T>(places: readonly T[], emptyIndex: number): (T | null)[] {
  return places.map((place, index) => (index === emptyIndex ? null : place));
}
