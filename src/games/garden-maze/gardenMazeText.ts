/** English text for Garden Maze. */
export const gardenMazeText = {
  name: 'Garden Maze',
  shortDescription: 'Find the cheese in the garden.',
  pictureLabel: 'A mouse in a garden maze, with sandy paths to choose from',
  levels: {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    mazeSize: (columns: number, rows: number) => `${columns}×${rows}`,
  },
  howToPlay:
    'It’s night in the garden! You can only see your next step. Help the mouse find the cheese.',
  play: {
    maze: 'Garden maze',
    mouse: (row: number, column: number) => `Mouse, row ${row}, column ${column}`,
    cheese: (row: number, column: number) => `Cheese, row ${row}, column ${column}`,
    step: { up: 'Step up', left: 'Step left', right: 'Step right', down: 'Step down' },
    stepBack: (step: string) => `${step}, already visited`,
    title: 'Find the cheese.',
    howToMove: 'Tap an arrow to move the mouse.',
    startOver: 'Start over',
  },
  found: {
    title: 'You found it!',
    nextLevel: (levelName: string) => `Next: ${levelName}`,
    allGames: 'All games',
    playAgain: 'Play again',
  },
} as const;
