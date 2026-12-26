import { useGameLayout, type MessageSizes } from '@/shared/game-layout/useGameLayout';

import type { MazeSize } from '../logic/maze.types';

const findMessageHeight = ({ titleLine, textLine, gap }: MessageSizes) =>
  titleLine + gap + textLine;

/** Squares fill the screen, but are never longer than this share of their shorter side. */
const maxSquareRatio = 1.25;

/** Sizes of the Game screen. The Maze always fits fully on it, whatever its shape. */
export function useGardenMazeLayout({ columns, rows }: MazeSize) {
  const layout = useGameLayout({ findMessageHeight, isStretched: true });
  const { area, isWide } = layout;

  // The hedge around the Maze.
  const frame = isWide
    ? { framePadding: layout.isShort ? 10 : 16, frameRadius: 36, groundRadius: 20 }
    : { framePadding: 10, frameRadius: 28, groundRadius: 18 };

  const widest = (area.width - frame.framePadding * 2) / columns;
  const highest = (area.height - frame.framePadding * 2) / rows;
  const square: SquareSize = {
    width: Math.min(widest, highest * maxSquareRatio),
    height: Math.min(highest, widest * maxSquareRatio),
  };
  // From the mockup. The limit is for very small Squares.
  const pathRadius = Math.min(
    (isWide ? 260 : 150) / Math.max(columns, rows),
    findShortSide(square) * 0.36,
  );

  return { layout, mazeLayout: { ...frame, square, pathRadius } };
}

/** Squares are not always square on the screen. */
export type SquareSize = { width: number; height: number };

/** For everything that must not be stretched, such as the arrows. */
export const findShortSide = ({ width, height }: SquareSize) => Math.min(width, height);

export type MazeLayout = ReturnType<typeof useGardenMazeLayout>['mazeLayout'];
