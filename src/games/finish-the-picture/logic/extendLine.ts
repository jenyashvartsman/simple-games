import type { Line, Point } from './drawing.types';
import { keepOnMissingHalf } from './startLine';

/** Smaller movements are left out, so a shaky finger still draws a smooth Line. */
const shortestStep = 3;

/** Draws the Line on to a new point. Returns the same Line if that is too close to its end. */
export function extendLine(line: Line, point: Point): Line {
  const end = line[line.length - 1];
  const next = keepOnMissingHalf(point);
  if (Math.hypot(next.x - end.x, next.y - end.y) < shortestStep) return line;
  return [...line, next];
}
