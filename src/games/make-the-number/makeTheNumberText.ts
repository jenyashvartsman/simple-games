import type { FullAnswer, PuzzleRules, Sign } from './logic/puzzle.types';

const countWords: Record<number, string> = { 2: 'two', 3: 'three', 4: 'four', 5: 'five' };

const signWords: Record<Sign, string> = { '+': 'plus', '−': 'minus', '×': 'times' };

/** Such as "three numbers and two signs". With one Sign, the Signs are already there. */
const whatToUse = ({ signs, numbersUsed }: PuzzleRules) => {
  const numbers = `${countWords[numbersUsed]} numbers`;
  return signs.length === 1 ? numbers : `${numbers} and ${countWords[numbersUsed - 1]} signs`;
};

/** English text for Make the Number. */
export const makeTheNumberText = {
  name: 'Make the Number',
  shortDescription: 'Add, subtract or multiply.',
  pictureLabel: 'Number tiles: 2 times 5 plus an empty space makes 13, with a 3 ready to go in',
  levels: {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    expert: 'Expert',
    master: 'Master',
  },
  howToPlay: (rules: PuzzleRules) => `Use ${whatToUse(rules)} to make the big number at the top.`,
  play: {
    make: 'Make',
    puzzleCount: (puzzleNumber: number, puzzles: number) => `${puzzleNumber}/${puzzles}`,
    puzzleCountLabel: (puzzleNumber: number, puzzles: number) =>
      `Number ${puzzleNumber} of ${puzzles}`,
    yourAnswer: 'Your answer',
    solvedAnswer: ({ numbers, signs }: FullAnswer) =>
      `Your answer: ${numbers
        .map((number, index) => (index === 0 ? number : `${signWords[signs[index - 1]]} ${number}`))
        .join(' ')}`,
    numbers: 'Numbers',
    number: (number: number) => `Number ${number}`,
    takeBackNumber: (number: number) => `Take back ${number}`,
    signs: 'Signs',
    sign: (sign: Sign) => signWords[sign],
    takeBackSign: (sign: Sign) => `Take back ${signWords[sign]}`,
    dragOrTap: (rules: PuzzleRules) => `Drag or tap ${whatToUse(rules)}.`,
    notYet: (total: number, leftToRightTotal: number) => {
      const makes = `That makes ${total < 0 ? 'less than 0' : total}.`;
      return total === leftToRightTotal ? `${makes} Try changing it.` : `× goes first. ${makes}`;
    },
    hint: 'Hint',
  },
  solved: {
    title: (target: number) => `You made ${target}!`,
    nextNumber: 'Next number',
    nextLevel: (levelName: string) => `Next: ${levelName}`,
    allGames: 'All games',
    playAgain: 'Play again',
  },
} as const;
