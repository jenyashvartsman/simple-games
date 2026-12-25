import type { Dot, JoinedDots, Point } from './dot.types';
import { findClosestDot } from './findClosestDot';
import { joinNextDot } from './joinNextDot';

/** A finger that is drawing joins the Next Dot when it comes this close. */
const drawReach = 18;
/** Largest distance between two checks, so a quick finger does not jump over a Dot. */
const longestStep = 6;

/** Joins every Next Dot on the way of a finger that is drawing. Other Dots are ignored. */
export function drawThroughDots(
  dots: readonly Dot[],
  joined: JoinedDots,
  from: Point,
  to: Point,
): JoinedDots {
  const right = to.x - from.x;
  const down = to.y - from.y;
  const steps = Math.max(1, Math.ceil(Math.hypot(right, down) / longestStep));

  let nowJoined = joined;
  for (let step = 1; step <= steps; step++) {
    const point = { x: from.x + (right * step) / steps, y: from.y + (down * step) / steps };
    if (findClosestDot(dots, point, drawReach) === nowJoined.joinedCount) {
      nowJoined = joinNextDot(dots, nowJoined);
    }
  }
  return nowJoined;
}
