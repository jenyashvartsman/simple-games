import type { Dot, JoinedDots, Point } from './dot.types';
import { findClosestDot } from './findClosestDot';
import { joinNextDot } from './joinNextDot';

/** A tap this close to a Dot means that Dot. */
export const tapReach = 28;

/** Joins the Next Dot if the child tapped it, or remembers a later Dot as wrong. */
export function tapDot(dots: readonly Dot[], joined: JoinedDots, point: Point): JoinedDots {
  const tappedDot = findClosestDot(dots, point, tapReach);
  if (tappedDot === null || tappedDot < joined.joinedCount) return joined;
  if (tappedDot === joined.joinedCount) return joinNextDot(dots, joined);
  return { ...joined, wrongDot: tappedDot };
}
