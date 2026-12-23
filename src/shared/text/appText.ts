/** English text for the app shell. Each game keeps its own text file. */
export const appText = {
  appName: 'Simple Games',
  gamesDirectory: {
    title: 'Pick a game',
    about: 'About',
    gameCard: (name: string, shortDescription: string) => `${name}. ${shortDescription}`,
  },
  gameDetails: {
    back: 'Back to all games',
    start: 'Start',
    levels: 'Levels',
    level: (name: string, detail?: string) => (detail ? `${name}, ${detail}` : name),
    finishedLevel: (level: string, bestResult?: string) =>
      bestResult ? `${level}, best result ${bestResult}` : `${level}, finished`,
  },
  game: {
    stop: 'Stop playing',
  },
  about: {
    back: 'Back to all games',
    pictureLabel: 'Four smiling blocks from the game',
    title: 'About Simple Games',
    intro: 'Simple games made for kids, on the web, Android and iPhone.',
    promises: [
      { title: 'No ads', text: 'Nothing to buy and nothing to click away from.' },
      { title: 'No sign-up', text: 'Kids open the app and play. No names, no accounts.' },
      { title: 'Plays offline', text: 'Once installed, it works without internet.' },
    ],
    /** Shown as plain text. While empty, the contact line is hidden. */
    contactEmail: '' as string,
    contact: (email: string) => `Grown-ups, write to us at ${email}`,
    version: (version: string) => `Version ${version}`,
  },
  crash: {
    title: 'Oops!',
    message: "Something went wrong. Let's go back to the games.",
    backToGames: 'All games',
  },
} as const;
