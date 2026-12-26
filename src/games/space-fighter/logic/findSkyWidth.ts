import type { WindowShape } from '@/shared/theme/useWindowShape';

import { skyMeasures } from './sky.types';

/** How wide a Sky is to fill this space, within limits that keep it playable. */
export function findSkyWidth(
  windowShape: WindowShape,
  space: { width: number; height: number },
): number {
  const { height, minWidth, maxWidth } = skyMeasures[windowShape];
  return Math.min(maxWidth, Math.max(minWidth, (height * space.width) / space.height));
}
