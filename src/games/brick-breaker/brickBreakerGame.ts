import type { Game } from '../game.types';
import { brickBreakerLevelColors } from './brickBreakerColors';
import { brickBreakerLevels } from './brickBreakerLevels';
import { brickBreakerText } from './brickBreakerText';
import { BrickBreakerHowToPlay } from './components/BrickBreakerHowToPlay';
import { BrickBreakerPicture } from './components/BrickBreakerPicture';
import { BrickBreakerPlay } from './components/BrickBreakerPlay';

export const brickBreakerGame: Game = {
  id: 'brick-breaker',
  name: brickBreakerText.name,
  shortDescription: brickBreakerText.shortDescription,
  Picture: BrickBreakerPicture,
  pictureLabel: brickBreakerText.pictureLabel,
  isPictureDark: true,
  HowToPlay: BrickBreakerHowToPlay,
  levels: brickBreakerLevels,
  levelColors: brickBreakerLevelColors,
  // Every finished level has the same Result, so there is never a better one.
  isBetterResult: () => false,
  Play: BrickBreakerPlay,
};
