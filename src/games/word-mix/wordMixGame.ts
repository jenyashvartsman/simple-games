import type { Game } from '../game.types';
import { WordMixHowToPlay } from './components/WordMixHowToPlay';
import { WordMixPicture } from './components/WordMixPicture';
import { WordMixPlay } from './components/WordMixPlay';
import { wordMixLevelColors } from './wordMixColors';
import { wordMixLevels } from './wordMixLevels';
import { wordMixText } from './wordMixText';

export const wordMixGame: Game = {
  id: 'word-mix',
  name: wordMixText.name,
  shortDescription: wordMixText.shortDescription,
  Picture: WordMixPicture,
  pictureLabel: wordMixText.pictureLabel,
  isPictureDark: true,
  HowToPlay: WordMixHowToPlay,
  levels: wordMixLevels,
  levelColors: wordMixLevelColors,
  // Every finished level has the same Result, so there is never a better one.
  isBetterResult: () => false,
  Play: WordMixPlay,
};
