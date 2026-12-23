import type { Stars } from './logic/drawing.types';

const cheers: Record<Stars, string> = {
  1: 'Nice drawing!',
  2: 'Great drawing!',
  3: 'What a match!',
};

/** English text for Finish the Picture. */
export const finishThePictureText = {
  name: 'Finish the Picture',
  shortDescription: 'Draw the missing half.',
  pictureLabel:
    'A butterfly with one half colored in and the other half a dotted line, with a pencil drawing it',
  levels: {
    easy: { name: 'Easy', guide: 'dotted line', whatToDraw: 'Follow the dotted line.' },
    medium: { name: 'Medium', guide: 'a few dots', whatToDraw: 'Join the dots.' },
    hard: { name: 'Hard', guide: 'no help', whatToDraw: 'Look at the left side and copy it.' },
  },
  howToPlay: 'Half of the picture is missing! Draw the other side to match.',
  pictures: {
    heart: 'heart',
    house: 'house',
    tree: 'tree',
    butterfly: 'butterfly',
    rocket: 'rocket',
    cat: 'cat',
    owl: 'owl',
    robot: 'robot',
    castle: 'castle',
    star: 'star',
    mushroom: 'mushroom',
    balloon: 'balloon',
    kite: 'kite',
    apple: 'apple',
    bunny: 'bunny',
    snowman: 'snowman',
    crown: 'crown',
    bear: 'bear',
    frog: 'frog',
    penguin: 'penguin',
    ladybug: 'ladybug',
    car: 'car',
    monster: 'monster',
    cake: 'cake',
    ghost: 'ghost',
    umbrella: 'umbrella',
    bell: 'bell',
    pear: 'pear',
    pig: 'pig',
    turtle: 'turtle',
    dog: 'dog',
    pumpkin: 'pumpkin',
    bee: 'bee',
    truck: 'truck',
    lion: 'lion',
    gift: 'gift',
  },
  play: {
    pictureCount: (pictureNumber: number, pictures: number) => `${pictureNumber}/${pictures}`,
    pictureCountLabel: (pictureNumber: number, pictures: number) =>
      `Picture ${pictureNumber} of ${pictures}`,
    halfPicture: (pictureName: string) =>
      `Half of ${/^[aeiou]/.test(pictureName) ? 'an' : 'a'} ${pictureName}`,
    title: 'Draw the other half',
    undo: 'Undo',
    done: 'Done',
  },
  finished: {
    picture: (pictureName: string) => `Your finished ${pictureName}`,
    stars: (stars: Stars) => `${stars} of 3 stars`,
    cheer: (stars: Stars) => cheers[stars],
    nextPicture: 'Next picture',
    drawAgain: 'Draw it again',
    nextLevel: (levelName: string) => `Next: ${levelName}`,
    allGames: 'All games',
    playAgain: 'Play again',
  },
} as const;
