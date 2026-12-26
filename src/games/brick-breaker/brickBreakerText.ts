/** English text for Brick Breaker. */
export const brickBreakerText = {
  name: 'Brick Breaker',
  shortDescription: 'Bounce the ball, break the bricks.',
  pictureLabel: 'A smiling ball bouncing off a paddle into rows of colorful bricks with faces',
  levels: {
    easy: { name: 'Easy', ball: 'slow ball' },
    medium: { name: 'Medium', ball: 'quick ball' },
    hard: { name: 'Hard', ball: 'fast ball' },
  },
  howToPlay: 'Slide the paddle to bounce the ball. Break every colored brick to win!',
  play: {
    boardCount: (levelName: string, boardNumber: number, boards: number) =>
      `${levelName} ${boardNumber}/${boards}`,
    boardCountLabel: (boardNumber: number, boards: number, toGo: string) =>
      `Board ${boardNumber} of ${boards}, ${toGo}`,
    bricksToGo: (bricks: number) => `${bricks} ${bricks === 1 ? 'brick' : 'bricks'} to go`,
    allDone: 'All done!',
    touchMessages: {
      howToStart: 'Drag the paddle, then let go to start.',
      grayBricks: 'Gray ones never break! Drag, then let go.',
      dropped: 'Oops! Drag, then let go to try again.',
    },
    mouseMessages: {
      howToStart: 'Slide the paddle, then tap to start.',
      grayBricks: 'Gray ones never break! Tap to start.',
      dropped: 'Oops! Tap to try again.',
    },
    startOver: 'Start over',
    board: 'Bricks, a paddle and a ball.',
    boardKeys: 'The left and right arrows slide the paddle, and space starts the ball.',
  },
  cleared: {
    title: 'You did it!',
    score: (drops: number) => {
      if (drops === 0) return 'You never dropped the ball!';
      return `You dropped the ball ${drops === 1 ? 'once' : `${drops} times`}.`;
    },
    nextBoard: 'Next bricks',
    doAgain: 'Do it again',
    nextLevel: (levelName: string) => `Next: ${levelName}`,
    allGames: 'All games',
    playAgain: 'Play again',
  },
} as const;
