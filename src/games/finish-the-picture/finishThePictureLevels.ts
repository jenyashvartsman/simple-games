import type { Level } from '../game.types';
import { finishThePictureText } from './finishThePictureText';
import { butterflyPicture } from './pictures/butterflyPicture';
import { castlePicture } from './pictures/castlePicture';
import { catPicture } from './pictures/catPicture';
import { heartPicture } from './pictures/heartPicture';
import { housePicture } from './pictures/housePicture';
import { owlPicture } from './pictures/owlPicture';
import type { Picture } from './pictures/picture.types';
import { robotPicture } from './pictures/robotPicture';
import { rocketPicture } from './pictures/rocketPicture';
import { treePicture } from './pictures/treePicture';

/** The help shown on the Missing Half. */
export type Guide = 'dottedLine' | 'dots' | 'none';

export type FinishThePictureLevel = Level & {
  guide: Guide;
  /** Short instruction shown while drawing. */
  whatToDraw: string;
  /** In play order. */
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
    pictureLevel('easy', 'dottedLine', [heartPicture, housePicture, treePicture]),
    pictureLevel('medium', 'dots', [butterflyPicture, rocketPicture, catPicture]),
    pictureLevel('hard', 'none', [owlPicture, robotPicture, castlePicture]),
  ];

/** The app shell passes plain Levels around, so this looks up their Pictures and Guide. */
export function findPictureLevel(level: Level): FinishThePictureLevel {
  return finishThePictureLevels.find(({ id }) => id === level.id) ?? finishThePictureLevels[0];
}
