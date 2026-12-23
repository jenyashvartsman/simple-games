import type { PuzzleRules } from './logic/puzzle.types';

const countWords: Record<number, string> = { 2: 'two', 3: 'three', 4: 'four', 5: 'five' };

/** Such as "three numbers and two signs". With one Sign, the Signs are already there. */
const whatToTap = ({ signs, numbersUsed }: PuzzleRules) => {
  const numbers = `${countWords[numbersUsed]} numbers`;
  return signs.length === 1 ? numbers : `${numbers} and ${countWords[numbersUsed - 1]} signs`;
};

/** English text for Make the Number. */
export const makeTheNumberText = {
  name: 'Make the Number',
  shortDescription: 'Add, subtract or multiply.',
  pictureLabel: 'Number tiles: 2 times 5 plus an empty space makes 13, with a 3 ready to go in',
  levels: {
    level: (levelNumber: number) => `Level ${levelNumber}`,
  },
  howToPlay: (rules: PuzzleRules) => `Use ${whatToTap(rules)} to make the big number at the top.`,
} as const;
