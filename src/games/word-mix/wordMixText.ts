/** English text for Word Mix. The Words themselves are in the words folder. */
export const wordMixText = {
  name: 'Word Mix',
  shortDescription: 'Put the letters back in order.',
  pictureLabel: 'Letter tiles that spell fox, with the last letter ready to go in',
  levels: {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    wordLength: (letters: number) => `${letters} letters`,
  },
  howToPlay:
    'The letters of a word got mixed up! Tap them in the right order to put the word back together.',
} as const;
