import type { Level } from '../game.types';
import type { PuzzleRules } from './logic/puzzle.types';
import { makeTheNumberText } from './makeTheNumberText';

export type MakeTheNumberLevel = Level & {
  puzzleRules: PuzzleRules;
};

const puzzleLevel = (
  id: keyof typeof makeTheNumberText.levels,
  puzzleRules: PuzzleRules,
): MakeTheNumberLevel => ({
  id,
  name: makeTheNumberText.levels[id],
  detail: puzzleRules.signs.join(' '),
  puzzleRules,
});

export const makeTheNumberLevels: readonly [MakeTheNumberLevel, ...MakeTheNumberLevel[]] = [
  puzzleLevel('easy', {
    signs: ['+'],
    numbersShown: 4,
    numbersUsed: 3,
    numberRange: { from: 1, to: 6 },
    targetRange: { from: 6, to: 15 },
  }),
  puzzleLevel('medium', {
    signs: ['+', '−'],
    numbersShown: 4,
    numbersUsed: 3,
    numberRange: { from: 1, to: 12 },
    targetRange: { from: 1, to: 20 },
  }),
  puzzleLevel('hard', {
    signs: ['+', '−'],
    numbersShown: 5,
    numbersUsed: 4,
    numberRange: { from: 2, to: 12 },
    targetRange: { from: 1, to: 20 },
  }),
  // From here on, the Numbers cannot reach the Target by adding alone, so × is always needed.
  puzzleLevel('expert', {
    signs: ['+', '−', '×'],
    numbersShown: 5,
    numbersUsed: 4,
    numberRange: { from: 2, to: 9 },
    targetRange: { from: 31, to: 60 },
  }),
  puzzleLevel('master', {
    signs: ['+', '−', '×'],
    numbersShown: 6,
    numbersUsed: 5,
    numberRange: { from: 2, to: 9 },
    targetRange: { from: 36, to: 60 },
  }),
];

/** The app shell passes plain Levels around, so this looks up their Puzzle rules. */
export function findPuzzleRules(level: Level): PuzzleRules {
  const { puzzleRules } =
    makeTheNumberLevels.find(({ id }) => id === level.id) ?? makeTheNumberLevels[0];
  return puzzleRules;
}
