import { inRandomOrder } from '@/shared/random/inRandomOrder';

import type { Answer, FullAnswer, Puzzle, PuzzleRules, Range } from './puzzle.types';
import { workOut } from './workOut';

/** Makes a random Puzzle that can be solved, with an empty Answer. */
export function makePuzzle(rules: PuzzleRules): Puzzle {
  let puzzle: Puzzle;
  do {
    puzzle = tryPuzzle(rules);
  } while (!isGoodPuzzle(puzzle, rules));
  return puzzle;
}

function tryPuzzle({ signs, numbersShown, numbersUsed, numberRange }: PuzzleRules): Puzzle {
  const numbers = inRandomOrder(everyNumberIn(numberRange)).slice(0, numbersShown);
  const knownAnswer: FullAnswer = {
    numbers: inRandomOrder(numbers).slice(0, numbersUsed),
    signs: Array.from({ length: numbersUsed - 1 }, () => inRandomOrder(signs)[0]),
  };
  return {
    target: workOut(knownAnswer),
    numbers,
    signs,
    knownAnswer,
    answer: emptyAnswer(numbersUsed, signs.length === 1 ? signs[0] : null),
  };
}

function emptyAnswer(numbersUsed: number, sign: Answer['signs'][number]): Answer {
  return {
    numbers: Array.from({ length: numbersUsed }, () => null),
    signs: Array.from({ length: numbersUsed - 1 }, () => sign),
  };
}

function isGoodPuzzle(
  { target, numbers, signs, knownAnswer }: Puzzle,
  { targetRange }: PuzzleRules,
): boolean {
  return (
    target >= targetRange.from &&
    target <= targetRange.to &&
    !numbers.includes(target) &&
    (!signs.includes('−') || knownAnswer.signs.includes('−')) &&
    !goesBelowZero(knownAnswer)
  );
}

/** Children this age may not know numbers below 0, so the known Answer never passes through any. */
function goesBelowZero({ numbers, signs }: FullAnswer): boolean {
  return numbers.some(
    (_, index) =>
      workOut({ numbers: numbers.slice(0, index + 1), signs: signs.slice(0, index) }) < 0,
  );
}

function everyNumberIn({ from, to }: Range): number[] {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index);
}
