/** In px. */
export type ScreenPoint = { x: number; y: number };

/** Which of the points is closest, counted from 0, or null if none is less than `reach` away. */
export function findClosest(
  from: ScreenPoint,
  points: readonly ScreenPoint[],
  reach: number,
): number | null {
  let closest: number | null = null;
  let shortest = reach;
  points.forEach(({ x, y }, index) => {
    const distance = Math.hypot(x - from.x, y - from.y);
    if (distance >= shortest) return;
    closest = index;
    shortest = distance;
  });
  return closest;
}
