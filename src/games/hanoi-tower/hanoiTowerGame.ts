import type { Game } from '../game.types';
import { HanoiTowerHowToPlay } from './components/HanoiTowerHowToPlay';
import { HanoiTowerPicture } from './components/HanoiTowerPicture';
import { HanoiTowerPlay } from './components/HanoiTowerPlay';
import { hanoiTowerLevelColors } from './hanoiTowerColors';
import { hanoiTowerLevels } from './hanoiTowerLevels';
import { hanoiTowerText } from './hanoiTowerText';

export const hanoiTowerGame: Game = {
  id: 'hanoi-tower',
  name: hanoiTowerText.name,
  shortDescription: hanoiTowerText.shortDescription,
  Picture: HanoiTowerPicture,
  pictureLabel: hanoiTowerText.pictureLabel,
  isPictureDark: true,
  HowToPlay: HanoiTowerHowToPlay,
  levels: hanoiTowerLevels,
  levelColors: hanoiTowerLevelColors,
  // A Result is the number of Moves, so fewer is better.
  isBetterResult: (moves, fewestMoves) => moves < fewestMoves,
  formatBestResult: (moves) => String(moves),
  Play: HanoiTowerPlay,
};
