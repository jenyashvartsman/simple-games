import type { Game } from '../game.types';
import { MakeTheNumberHowToPlay } from './components/MakeTheNumberHowToPlay';
import { MakeTheNumberPicture } from './components/MakeTheNumberPicture';
import { MakeTheNumberPlay } from './components/MakeTheNumberPlay';
import { makeTheNumberLevelColors } from './makeTheNumberColors';
import { makeTheNumberLevels } from './makeTheNumberLevels';
import { makeTheNumberText } from './makeTheNumberText';

export const makeTheNumberGame: Game = {
  id: 'make-the-number',
  name: makeTheNumberText.name,
  shortDescription: makeTheNumberText.shortDescription,
  Picture: MakeTheNumberPicture,
  pictureLabel: makeTheNumberText.pictureLabel,
  isPictureDark: true,
  HowToPlay: MakeTheNumberHowToPlay,
  levels: makeTheNumberLevels,
  levelColors: makeTheNumberLevelColors,
  // Every finished level has the same Result, so there is never a better one.
  isBetterResult: () => false,
  Play: MakeTheNumberPlay,
};
