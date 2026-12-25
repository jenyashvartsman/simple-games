import type { Game } from '../game.types';
import { ConnectTheDotsHowToPlay } from './components/ConnectTheDotsHowToPlay';
import { ConnectTheDotsPicture } from './components/ConnectTheDotsPicture';
import { ConnectTheDotsPlay } from './components/ConnectTheDotsPlay';
import { connectTheDotsLevelColors } from './connectTheDotsColors';
import { connectTheDotsLevels } from './connectTheDotsLevels';
import { connectTheDotsText } from './connectTheDotsText';

export const connectTheDotsGame: Game = {
  id: 'connect-the-dots',
  name: connectTheDotsText.name,
  shortDescription: connectTheDotsText.shortDescription,
  Picture: ConnectTheDotsPicture,
  pictureLabel: connectTheDotsText.pictureLabel,
  isPictureDark: true,
  HowToPlay: ConnectTheDotsHowToPlay,
  levels: connectTheDotsLevels,
  levelColors: connectTheDotsLevelColors,
  // Every finished level has the same Result, so there is never a better one.
  isBetterResult: () => false,
  Play: ConnectTheDotsPlay,
};
