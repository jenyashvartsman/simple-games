import { colors } from '@/shared/theme/theme';

import type { ArtShape } from './art.types';

export const fill = (path: string, color: string): ArtShape => ({ path, color });

export const line = (path: string, lineWidth: number, color: string = colors.ink): ArtShape => ({
  path,
  color,
  lineWidth,
});

export const oval = (x: number, y: number, radiusX: number, radiusY: number, color: string) =>
  fill(
    `M${x - radiusX} ${y}a${radiusX} ${radiusY} 0 1 0 ${radiusX * 2} 0` +
      `a${radiusX} ${radiusY} 0 1 0 ${-radiusX * 2} 0Z`,
    color,
  );

export const circle = (x: number, y: number, radius: number, color: string) =>
  oval(x, y, radius, radius, color);

/** An eye that looks a little down and to the right, with a glint. */
export const eye = (x: number, y: number, radius: number): ArtShape[] => [
  circle(x, y, radius, colors.surface),
  circle(x + 0.8, y + 1.2, radius * 0.52, colors.ink),
  circle(x + 2.2, y - 0.6, radius * 0.18, colors.surface),
];
