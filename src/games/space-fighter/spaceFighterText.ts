/** English text for Space Fighter. */
export const spaceFighterText = {
  name: 'Space Fighter',
  shortDescription: 'Zap the aliens, dodge the goo.',
  pictureLabel:
    'A rocket ship with a smiling pilot zapping a row of silly aliens, with a ringed planet behind',
  levels: {
    easy: { name: 'Easy', goo: 'calm aliens' },
    medium: { name: 'Medium', goo: 'some goo' },
    hard: { name: 'Hard', goo: 'lots of goo' },
  },
  howToPlay: 'Slide your ship to dodge the goo. Zap every alien to win!',
} as const;
