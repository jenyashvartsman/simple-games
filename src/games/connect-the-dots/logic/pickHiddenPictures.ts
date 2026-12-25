import { inRandomOrder } from '@/shared/random/inRandomOrder';

import type { HiddenPicture } from '../hidden-pictures/hiddenPicture.types';

const picturesPerSession = 3;

/** Different random Hidden Pictures for one Play Session. */
export function pickHiddenPictures(hiddenPictures: readonly HiddenPicture[]): HiddenPicture[] {
  return inRandomOrder(hiddenPictures).slice(0, picturesPerSession);
}
