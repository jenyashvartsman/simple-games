import type { Point } from './sky.types';

export function isNear(one: Point, other: Point, distance: number): boolean {
  return Math.hypot(one.x - other.x, one.y - other.y) < distance;
}
