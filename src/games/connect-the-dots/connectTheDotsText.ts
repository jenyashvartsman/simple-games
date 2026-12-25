/** English text for Connect the Dots. */
export const connectTheDotsText = {
  name: 'Connect the Dots',
  shortDescription: 'Join the numbers in order.',
  pictureLabel: 'Numbered dots half joined by a line that is turning into a fish',
  levels: {
    easy: { name: 'Easy', dots: '10 dots' },
    medium: { name: 'Medium', dots: '20 dots' },
    hard: { name: 'Hard', dots: '40 dots' },
  },
  howToPlay: 'A picture is hiding in the dots! Join the numbers in order to find it.',
  hiddenPictures: {
    star: 'a star',
    fish: 'a fish',
    iceCream: 'an ice cream',
    duck: 'a duck',
    whale: 'a whale',
    mushroom: 'a mushroom',
    dinosaur: 'a dinosaur',
    elephant: 'an elephant',
    octopus: 'an octopus',
  },
} as const;
