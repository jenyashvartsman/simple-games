import { sheetSize } from '@/shared/art/sheetSize';

import type { Line, Point } from './drawing.types';
import { middleX } from './sheet';

/** How far left of the Middle Line, or outside the Sheet, a Line can start. */
const startMargin = 20;
/** Keeps a Line from being cut off at the edge of the Sheet. */
const edgeMargin = 4;

const keepBetween = (min: number, value: number, max: number) =>
  Math.min(max, Math.max(min, Math.round(value)));

/** The closest point on the Missing Half. */
export function keepOnMissingHalf({ x, y }: Point): Point {
  return {
    x: keepBetween(middleX, x, sheetSize - edgeMargin),
    y: keepBetween(edgeMargin, y, sheetSize - edgeMargin),
  };
}

/** False on the left half, which is already drawn, and on the paper around the Sheet. */
export const canStartLine = ({ x, y }: Point) =>
  x >= middleX - startMargin &&
  x <= sheetSize + startMargin &&
  y >= -startMargin &&
  y <= sheetSize + startMargin;

/** A new Line, or null where none can start. */
export function startLine(point: Point): Line | null {
  return canStartLine(point) ? [keepOnMissingHalf(point)] : null;
}
