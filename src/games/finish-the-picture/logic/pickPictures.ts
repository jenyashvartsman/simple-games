import { inRandomOrder } from '@/shared/random/inRandomOrder';

import type { Picture } from '../pictures/picture.types';

const picturesPerSession = 3;

/** Different random Pictures for one Play Session. */
export function pickPictures(pictures: readonly Picture[]): Picture[] {
  return inRandomOrder(pictures).slice(0, picturesPerSession);
}
