import { sheetSize } from '@/shared/art/sheetSize';

import type { Point } from './drawing.types';

/** Largest distance between two points next to each other. */
export const pointSpacing = 8;

const findDistance = (from: Point, to: Point) => Math.hypot(to.x - from.x, to.y - from.y);

/** Where a curve is after a share of its way, from its two ends and two control points. */
function findCurvePoint([from, control1, control2, to]: readonly Point[], share: number): Point {
  const rest = 1 - share;
  const blend = (axis: 'x' | 'y') =>
    rest ** 3 * from[axis] +
    3 * rest ** 2 * share * control1[axis] +
    3 * rest * share ** 2 * control2[axis] +
    share ** 3 * to[axis];
  return { x: blend('x'), y: blend('y') };
}

/**
 * Points along the Missing Half, worked out from the outline of the left half.
 * The outline is an SVG path of M, L and C commands with absolute positions.
 */
export function findOutlinePoints(outline: string): Point[] {
  const points: Point[] = [];

  for (const [, command, positions] of outline.matchAll(/([MLC])([^MLC]*)/g)) {
    const numbers = positions
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    const stops = Array.from({ length: numbers.length / 2 }, (_, index) => ({
      x: sheetSize - numbers[index * 2],
      y: numbers[index * 2 + 1],
    }));
    if (command === 'M') {
      points.push(stops[0]);
      continue;
    }

    const from = points[points.length - 1];
    const end = stops[stops.length - 1];
    // A straight line is a curve with its control points spread evenly along it.
    const curve =
      command === 'C'
        ? [from, ...stops]
        : [0, 1 / 3, 2 / 3, 1].map((share) => ({
            x: from.x + (end.x - from.x) * share,
            y: from.y + (end.y - from.y) * share,
          }));
    const longestWay = curve
      .slice(1)
      .reduce((length, stop, index) => length + findDistance(curve[index], stop), 0);
    const steps = Math.max(1, Math.ceil(longestWay / pointSpacing));
    for (let step = 1; step <= steps; step++) points.push(findCurvePoint(curve, step / steps));
  }
  return points;
}
