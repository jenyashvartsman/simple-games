import type { Game } from '../game.types';
import { SpaceFighterHowToPlay } from './components/SpaceFighterHowToPlay';
import { SpaceFighterPicture } from './components/SpaceFighterPicture';
import { SpaceFighterPlay } from './components/SpaceFighterPlay';
import { spaceFighterLevelColors } from './spaceFighterColors';
import { spaceFighterLevels } from './spaceFighterLevels';
import { spaceFighterText } from './spaceFighterText';

export const spaceFighterGame: Game = {
  id: 'space-fighter',
  name: spaceFighterText.name,
  shortDescription: spaceFighterText.shortDescription,
  Picture: SpaceFighterPicture,
  pictureLabel: spaceFighterText.pictureLabel,
  isPictureDark: true,
  HowToPlay: SpaceFighterHowToPlay,
  levels: spaceFighterLevels,
  levelColors: spaceFighterLevelColors,
  // Every finished level has the same Result, so there is never a better one.
  isBetterResult: () => false,
  Play: SpaceFighterPlay,
};
