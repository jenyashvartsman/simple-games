import type { Game } from '../game.types';
import { FinishThePictureHowToPlay } from './components/FinishThePictureHowToPlay';
import { FinishThePicturePicture } from './components/FinishThePicturePicture';
import { FinishThePicturePlay } from './components/FinishThePicturePlay';
import { finishThePictureLevelColors } from './finishThePictureColors';
import { finishThePictureLevels } from './finishThePictureLevels';
import { finishThePictureText } from './finishThePictureText';

export const finishThePictureGame: Game = {
  id: 'finish-the-picture',
  name: finishThePictureText.name,
  shortDescription: finishThePictureText.shortDescription,
  Picture: FinishThePicturePicture,
  pictureLabel: finishThePictureText.pictureLabel,
  isPictureDark: true,
  HowToPlay: FinishThePictureHowToPlay,
  levels: finishThePictureLevels,
  levelColors: finishThePictureLevelColors,
  // A Result is the total of Stars, so more is better.
  isBetterResult: (stars, bestStars) => stars > bestStars,
  formatBestResult: (stars) => String(stars),
  Play: FinishThePicturePlay,
};
