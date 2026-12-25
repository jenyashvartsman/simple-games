import type { Level } from '../game.types';
import { connectTheDotsText } from './connectTheDotsText';
import { dinosaurPicture } from './hidden-pictures/dinosaurPicture';
import { duckPicture } from './hidden-pictures/duckPicture';
import { elephantPicture } from './hidden-pictures/elephantPicture';
import { fishPicture } from './hidden-pictures/fishPicture';
import type { HiddenPicture } from './hidden-pictures/hiddenPicture.types';
import { iceCreamPicture } from './hidden-pictures/iceCreamPicture';
import { mushroomPicture } from './hidden-pictures/mushroomPicture';
import { octopusPicture } from './hidden-pictures/octopusPicture';
import { starPicture } from './hidden-pictures/starPicture';
import { whalePicture } from './hidden-pictures/whalePicture';

export type ConnectTheDotsLevel = Level & {
  /** The Next Dot glows by itself, so there is no Hint. */
  alwaysGlows: boolean;
  /** All the Hidden Pictures a Play Session picks from. */
  hiddenPictures: readonly HiddenPicture[];
};

const dotsLevel = (
  id: keyof typeof connectTheDotsText.levels,
  hiddenPictures: readonly HiddenPicture[],
): ConnectTheDotsLevel => {
  const { name, dots: detail } = connectTheDotsText.levels[id];
  return { id, name, detail, alwaysGlows: id === 'easy', hiddenPictures };
};

export const connectTheDotsLevels: readonly [ConnectTheDotsLevel, ...ConnectTheDotsLevel[]] = [
  dotsLevel('easy', [starPicture, fishPicture, iceCreamPicture]),
  dotsLevel('medium', [duckPicture, whalePicture, mushroomPicture]),
  dotsLevel('hard', [dinosaurPicture, elephantPicture, octopusPicture]),
];

/** The app shell passes plain Levels around, so this looks up their Hidden Pictures. */
export function findDotsLevel(level: Level): ConnectTheDotsLevel {
  return connectTheDotsLevels.find(({ id }) => id === level.id) ?? connectTheDotsLevels[0];
}
