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
} as const;
