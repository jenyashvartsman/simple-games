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
  play: {
    wordCount: (wordNumber: number, words: number) => `${wordNumber}/${words}`,
    wordCountLabel: (wordNumber: number, words: number) => `Word ${wordNumber} of ${words}`,
    yourWord: 'Your word',
    solvedWord: (word: string) => `Your word: ${word}`,
    mix: 'Mixed-up letters',
    letter: (letter: string) => `Letter ${letter}`,
    takeBack: (letter: string) => `Take back ${letter}`,
    tapInOrder: 'Tap the letters in order.',
    notQuite: 'Not quite! Tap a letter to take it back.',
    hint: 'Hint',
  },
  solved: {
    title: 'You got it!',
    nextWord: 'Next word',
    nextLevel: (levelName: string) => `Next: ${levelName}`,
    allGames: 'All games',
    playAgain: 'Play again',
  },
} as const;
