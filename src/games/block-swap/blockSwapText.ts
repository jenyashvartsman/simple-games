/** English text for Block Swap. */
export const blockSwapText = {
  name: 'Block Swap',
  shortDescription: 'Swap the blocks to line up the colors.',
  pictureLabel: 'Colorful blocks with faces, two of them swapping places',
  howToPlay: {
    instructions: 'Swap two blocks that touch. You win when the colors line up in:',
    rows: 'Rows',
    or: 'or',
    columns: 'Columns',
  },
  play: {
    moves: (moves: number) => `Moves ${moves}`,
    board: (size: number) => `${size} by ${size} board`,
    block: (color: string, row: number, column: number) => `${color}, row ${row}, column ${column}`,
    dragOrTap: 'Drag or tap a block.',
    tapTouching: 'Now tap a block that touches it.',
    goal: 'Make every row one color, or every column.',
    startOver: 'Start over',
  },
  solved: {
    title: 'You did it!',
    result: (moves: number) => `Solved in ${moves} ${moves === 1 ? 'move' : 'moves'}`,
    nextLevel: (levelName: string) => `Next: ${levelName}`,
    allGames: 'All games',
    playAgain: 'Play again',
  },
} as const;
