import type { Level } from '../game.types';
import { finishThePictureText } from './finishThePictureText';
import { applePicture } from './pictures/applePicture';
import { balloonPicture } from './pictures/balloonPicture';
import { bearPicture } from './pictures/bearPicture';
import { beePicture } from './pictures/beePicture';
import { bellPicture } from './pictures/bellPicture';
import { bunnyPicture } from './pictures/bunnyPicture';
import { butterflyPicture } from './pictures/butterflyPicture';
import { cakePicture } from './pictures/cakePicture';
import { carPicture } from './pictures/carPicture';
import { castlePicture } from './pictures/castlePicture';
import { catPicture } from './pictures/catPicture';
import { crownPicture } from './pictures/crownPicture';
import { dogPicture } from './pictures/dogPicture';
import { frogPicture } from './pictures/frogPicture';
import { ghostPicture } from './pictures/ghostPicture';
import { giftPicture } from './pictures/giftPicture';
import { heartPicture } from './pictures/heartPicture';
import { housePicture } from './pictures/housePicture';
import { kitePicture } from './pictures/kitePicture';
import { ladybugPicture } from './pictures/ladybugPicture';
import { lionPicture } from './pictures/lionPicture';
import { monsterPicture } from './pictures/monsterPicture';
import { mushroomPicture } from './pictures/mushroomPicture';
import { owlPicture } from './pictures/owlPicture';
import { pearPicture } from './pictures/pearPicture';
import { penguinPicture } from './pictures/penguinPicture';
import type { Picture } from './pictures/picture.types';
import { pigPicture } from './pictures/pigPicture';
import { pumpkinPicture } from './pictures/pumpkinPicture';
import { robotPicture } from './pictures/robotPicture';
import { rocketPicture } from './pictures/rocketPicture';
import { snowmanPicture } from './pictures/snowmanPicture';
import { starPicture } from './pictures/starPicture';
import { truckPicture } from './pictures/truckPicture';
import { treePicture } from './pictures/treePicture';
import { turtlePicture } from './pictures/turtlePicture';
import { umbrellaPicture } from './pictures/umbrellaPicture';

/** The help shown on the Missing Half. */
export type Guide = 'dottedLine' | 'dots' | 'none';

export type FinishThePictureLevel = Level & {
  guide: Guide;
  /** Short instruction shown while drawing. */
  whatToDraw: string;
  /** All the Pictures a Play Session picks from. */
  pictures: readonly Picture[];
};

const pictureLevel = (
  id: keyof typeof finishThePictureText.levels,
  guide: Guide,
  pictures: readonly Picture[],
): FinishThePictureLevel => {
  const { name, guide: detail, whatToDraw } = finishThePictureText.levels[id];
  return { id, name, detail, guide, whatToDraw, pictures };
};

export const finishThePictureLevels: readonly [FinishThePictureLevel, ...FinishThePictureLevel[]] =
  [
    pictureLevel('easy', 'dottedLine', [
      heartPicture,
      housePicture,
      treePicture,
      starPicture,
      mushroomPicture,
      balloonPicture,
      kitePicture,
      applePicture,
      ghostPicture,
      umbrellaPicture,
      bellPicture,
      pearPicture,
    ]),
    pictureLevel('medium', 'dots', [
      butterflyPicture,
      rocketPicture,
      catPicture,
      bunnyPicture,
      snowmanPicture,
      crownPicture,
      bearPicture,
      frogPicture,
      pigPicture,
      turtlePicture,
      dogPicture,
      pumpkinPicture,
    ]),
    pictureLevel('hard', 'none', [
      owlPicture,
      robotPicture,
      castlePicture,
      penguinPicture,
      ladybugPicture,
      carPicture,
      monsterPicture,
      cakePicture,
      beePicture,
      truckPicture,
      lionPicture,
      giftPicture,
    ]),
  ];

/** The app shell passes plain Levels around, so this looks up their Pictures and Guide. */
export function findPictureLevel(level: Level): FinishThePictureLevel {
  return finishThePictureLevels.find(({ id }) => id === level.id) ?? finishThePictureLevels[0];
}
