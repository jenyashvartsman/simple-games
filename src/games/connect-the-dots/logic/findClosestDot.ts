import type { Dot, Point } from './dot.types';

/** Position of the Dot closest to a point, or null when none is within reach. */
export function findClosestDot(dots: readonly Dot[], point: Point, reach: number): number | null {
  let closestDot: number | null = null;
  let closestDistance = reach;
  dots.forEach(([x, y], position) => {
    const distance = Math.hypot(point.x - x, point.y - y);
    if (distance >= closestDistance) return;
    closestDistance = distance;
    closestDot = position;
  });
  return closestDot;
}
