import type { Level } from '../game.types';
import { connectTheDotsText } from './connectTheDotsText';
import { applePicture } from './hidden-pictures/applePicture';
import { bellPicture } from './hidden-pictures/bellPicture';
import { birdPicture } from './hidden-pictures/birdPicture';
import { boatPicture } from './hidden-pictures/boatPicture';
import { bunnyPicture } from './hidden-pictures/bunnyPicture';
import { butterflyPicture } from './hidden-pictures/butterflyPicture';
import { carPicture } from './hidden-pictures/carPicture';
import { carrotPicture } from './hidden-pictures/carrotPicture';
import { castlePicture } from './hidden-pictures/castlePicture';
import { catPicture } from './hidden-pictures/catPicture';
import { crabPicture } from './hidden-pictures/crabPicture';
import { crocodilePicture } from './hidden-pictures/crocodilePicture';
import { crownPicture } from './hidden-pictures/crownPicture';
import { cupcakePicture } from './hidden-pictures/cupcakePicture';
import { dinosaurPicture } from './hidden-pictures/dinosaurPicture';
import { duckPicture } from './hidden-pictures/duckPicture';
import { elephantPicture } from './hidden-pictures/elephantPicture';
import { fishPicture } from './hidden-pictures/fishPicture';
import { gemPicture } from './hidden-pictures/gemPicture';
import { giraffePicture } from './hidden-pictures/giraffePicture';
import { heartPicture } from './hidden-pictures/heartPicture';
import type { HiddenPicture } from './hidden-pictures/hiddenPicture.types';
import { horsePicture } from './hidden-pictures/horsePicture';
import { housePicture } from './hidden-pictures/housePicture';
import { iceCreamPicture } from './hidden-pictures/iceCreamPicture';
import { kitePicture } from './hidden-pictures/kitePicture';
import { mushroomPicture } from './hidden-pictures/mushroomPicture';
import { octopusPicture } from './hidden-pictures/octopusPicture';
import { owlPicture } from './hidden-pictures/owlPicture';
import { rocketPicture } from './hidden-pictures/rocketPicture';
import { snailPicture } from './hidden-pictures/snailPicture';
import { starPicture } from './hidden-pictures/starPicture';
import { trainPicture } from './hidden-pictures/trainPicture';
import { treePicture } from './hidden-pictures/treePicture';
import { turtlePicture } from './hidden-pictures/turtlePicture';
import { umbrellaPicture } from './hidden-pictures/umbrellaPicture';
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
  dotsLevel('easy', [
    starPicture,
    fishPicture,
    iceCreamPicture,
    housePicture,
    heartPicture,
    boatPicture,
    kitePicture,
    crownPicture,
    treePicture,
    rocketPicture,
    carrotPicture,
    gemPicture,
  ]),
  dotsLevel('medium', [
    duckPicture,
    whalePicture,
    mushroomPicture,
    catPicture,
    applePicture,
    carPicture,
    birdPicture,
    umbrellaPicture,
    bellPicture,
    butterflyPicture,
    cupcakePicture,
    snailPicture,
  ]),
  dotsLevel('hard', [
    dinosaurPicture,
    elephantPicture,
    octopusPicture,
    giraffePicture,
    castlePicture,
    trainPicture,
    crabPicture,
    crocodilePicture,
    owlPicture,
    bunnyPicture,
    horsePicture,
    turtlePicture,
  ]),
];

/** The app shell passes plain Levels around, so this looks up their Hidden Pictures. */
export function findDotsLevel(level: Level): ConnectTheDotsLevel {
  return connectTheDotsLevels.find(({ id }) => id === level.id) ?? connectTheDotsLevels[0];
}
