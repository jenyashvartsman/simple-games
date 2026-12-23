import type { Level } from '../game.types';
import type { PuzzleRules } from './logic/puzzle.types';
import { makeTheNumberText } from './makeTheNumberText';

export type MakeTheNumberLevel = Level & {
  puzzleRules: PuzzleRules;
};

const puzzleLevel = (levelNumber: number, puzzleRules: PuzzleRules): MakeTheNumberLevel => ({
  id: `level-${levelNumber}`,
  name: makeTheNumberText.levels.level(levelNumber),
  buttonName: `${levelNumber}`,
  detail: puzzleRules.signs.join(' '),
  puzzleRules,
});

export const makeTheNumberLevels: readonly [MakeTheNumberLevel, ...MakeTheNumberLevel[]] = [
  puzzleLevel(1, {
    signs: ['+'],
    numbersShown: 4,
    numbersUsed: 3,
    numberRange: { from: 1, to: 6 },
    targetRange: { from: 6, to: 15 },
  }),
  puzzleLevel(2, {
    signs: ['+', '−'],
    numbersShown: 4,
    numbersUsed: 3,
    numberRange: { from: 1, to: 12 },
    targetRange: { from: 1, to: 20 },
  }),
  puzzleLevel(3, {
    signs: ['+', '−'],
    numbersShown: 5,
    numbersUsed: 4,
    numberRange: { from: 2, to: 12 },
    targetRange: { from: 1, to: 20 },
  }),
  // From here on, the Numbers cannot reach the Target by adding alone, so × is always needed.
  puzzleLevel(4, {
    signs: ['+', '−', '×'],
    numbersShown: 5,
    numbersUsed: 4,
    numberRange: { from: 2, to: 9 },
    targetRange: { from: 31, to: 60 },
  }),
  puzzleLevel(5, {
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
