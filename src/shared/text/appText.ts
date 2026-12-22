/** English text for the app shell. Each game keeps its own text file. */
export const appText = {
  appName: 'Simple Games',
  gamesDirectory: {
    title: 'Pick a game',
  },
  gameDetails: {
    back: 'Back to all games',
    start: 'Start',
  },
  game: {
    stop: 'Stop playing',
  },
  about: {
    title: 'About',
  },
  crash: {
    title: 'Oops!',
    message: "Something went wrong. Let's go back to the games.",
    backToGames: 'All games',
  },
} as const;
