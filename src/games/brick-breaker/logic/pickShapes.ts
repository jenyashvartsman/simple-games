import { inRandomOrder } from '@/shared/random/inRandomOrder';

import type { BrickShape } from '../shapes/brickShape.types';

const shapesPerSession = 3;

/** Different random Shapes for one Play Session. */
export function pickShapes(shapes: readonly BrickShape[]): BrickShape[] {
  return inRandomOrder(shapes).slice(0, shapesPerSession);
}
