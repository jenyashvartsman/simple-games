/** English text for Garden Maze. */
export const gardenMazeText = {
  name: 'Garden Maze',
  shortDescription: 'Find the cheese in the garden.',
  pictureLabel: 'A mouse in a garden maze, with sandy paths to choose from',
  levels: {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    mazeSize: (size: number) => `${size}×${size}`,
  },
  howToPlay:
    'It’s night in the garden! You can only see your next step. Help the mouse find the cheese.',
} as const;
