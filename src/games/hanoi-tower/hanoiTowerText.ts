/** English text for Hanoi Tower. */
export const hanoiTowerText = {
  name: 'Hanoi Tower',
  shortDescription: 'Move the tower, ring by ring.',
  pictureLabel: 'Colorful rings with faces on three pegs, one ring moving to the peg with a star',
  levels: {
    easy: { name: 'Easy', rings: '3 rings' },
    medium: { name: 'Medium', rings: '4 rings' },
    hard: { name: 'Hard', rings: '5 rings' },
  },
  howToPlay: 'Move the tower to the star, one ring at a time. A big ring can’t sit on a small one!',
  play: {
    moves: (moves: number) => `Moves ${moves}`,
    title: 'Move the tower to the star',
    dragTopRing: 'Drag the top ring to another peg.',
    tapAnotherPeg: 'Now tap another peg.',
    followHint: 'Drag the ring with the white edge to the bright peg.',
    tooBig: 'Too big! It needs a bigger ring under it.',
    hint: 'Hint',
    startOver: 'Start over',
    // Screen readers hear these together, such as "Peg 3, with the star, 2 rings, size 1 on top".
    peg: (pegNumber: number) => `Peg ${pegNumber}`,
    withStar: 'with the star',
    rings: (rings: number) =>
      rings === 0 ? 'empty' : `${rings} ${rings === 1 ? 'ring' : 'rings'}`,
    topRing: (size: number) => `size ${size} on top`,
    pickedUpRing: (size: number) => `size ${size} picked up`,
    hintFrom: 'hint: move its top ring',
    hintTo: 'hint: put the ring here',
  },
  moved: {
    stand: 'The whole tower is at the star',
    title: 'You did it!',
    result: (moves: number, fewestMoves: number) =>
      moves <= fewestMoves
        ? `${moves} moves. That’s the fewest possible!`
        : `${moves} moves. Can you do it in ${fewestMoves}?`,
    nextLevel: (levelName: string) => `Next: ${levelName}`,
    allGames: 'All games',
    playAgain: 'Play again',
  },
} as const;
