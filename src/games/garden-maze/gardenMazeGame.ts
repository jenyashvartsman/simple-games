import type { Game } from '../game.types';
import { GardenMazeHowToPlay } from './components/GardenMazeHowToPlay';
import { GardenMazePicture } from './components/GardenMazePicture';
import { GardenMazePlay } from './components/GardenMazePlay';
import { gardenMazeLevelColors } from './gardenMazeColors';
import { gardenMazeLevels } from './gardenMazeLevels';
import { gardenMazeText } from './gardenMazeText';

export const gardenMazeGame: Game = {
  id: 'garden-maze',
  name: gardenMazeText.name,
  shortDescription: gardenMazeText.shortDescription,
  Picture: GardenMazePicture,
  pictureLabel: gardenMazeText.pictureLabel,
  isPictureDark: true,
  HowToPlay: GardenMazeHowToPlay,
  levels: gardenMazeLevels,
  levelColors: gardenMazeLevelColors,
  // Every finished Maze has the same Result, so there is never a better one.
  isBetterResult: () => false,
  Play: GardenMazePlay,
};
