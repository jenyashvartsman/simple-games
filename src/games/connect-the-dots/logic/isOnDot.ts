import type { Dot, Point } from './dot.types';
import { findClosestDot } from './findClosestDot';
import { tapReach } from './tapDot';

/** True when a touch here means a Dot, and is not just a palm resting on the Sheet. */
export const isOnDot = (dots: readonly Dot[], point: Point) =>
  findClosestDot(dots, point, tapReach) !== null;
