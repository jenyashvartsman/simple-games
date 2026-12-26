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
  play: {
    waveCount: (levelName: string, waveNumber: number, waves: number) =>
      `${levelName} ${waveNumber}/${waves}`,
    waveCountLabel: (waveNumber: number, waves: number, toGo: string, life: string) =>
      `Wave ${waveNumber} of ${waves}, ${toGo}, ${life}`,
    lifeLeft: (life: number, fullLife: number) => `life ${life} of ${fullLife}`,
    aliensToGo: (aliens: number) => `${aliens} ${aliens === 1 ? 'alien' : 'aliens'} to go`,
    allDone: 'All done!',
    touchMessages: {
      howToStart: 'Drag to fly. Let go to start.',
      helmets: 'Helmets take two hits! Drag, then let go.',
      bigAlien: 'Here comes the big one! Drag, then let go.',
    },
    mouseMessages: {
      howToStart: 'Slide to fly. Tap to start.',
      helmets: 'Helmets take two hits! Tap to start.',
      bigAlien: 'Here comes the big one! Tap to start.',
    },
    startOver: 'Start over',
    sky: 'Aliens, and a rocket ship that zaps them.',
    skyKeys: 'The left and right arrows slide the ship, and space starts the wave.',
  },
  wornOut: {
    title: 'Oh no!',
    text: 'Your ship needs a rest.',
    tryAgain: 'Try again',
  },
  cleared: {
    title: 'You did it!',
    score: (bumps: number) => {
      if (bumps === 0) return 'Nothing bumped your ship!';
      return `Your ship got bumped ${bumps === 1 ? 'once' : `${bumps} times`}.`;
    },
    nextWave: 'Next wave',
    doAgain: 'Do it again',
    nextLevel: (levelName: string) => `Next: ${levelName}`,
    allGames: 'All games',
    playAgain: 'Play again',
  },
} as const;
