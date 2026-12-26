import type { WindowShape } from '@/shared/theme/useWindowShape';

import { boardShapes } from './board.types';

/** How wide a Board is to fill this space, within limits that keep it playable. */
export function findBoardWidth(
  shape: WindowShape,
  space: { width: number; height: number },
): number {
  const { height, minWidth, maxWidth } = boardShapes[shape];
  return Math.min(maxWidth, Math.max(minWidth, (height * space.width) / space.height));
}
