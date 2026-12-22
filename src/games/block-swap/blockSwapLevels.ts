import type { Level } from '../game.types';

export type BlockSwapLevel = Level & {
  /** Blocks along each side of the Board. */
  boardSize: number;
};

const boardSizeLevel = (boardSize: number): BlockSwapLevel => ({
  id: `${boardSize}x${boardSize}`,
  name: `${boardSize}×${boardSize}`,
  boardSize,
});

export const blockSwapLevels: readonly [BlockSwapLevel, ...BlockSwapLevel[]] = [
  boardSizeLevel(3),
  boardSizeLevel(4),
  boardSizeLevel(5),
  boardSizeLevel(6),
  boardSizeLevel(7),
  boardSizeLevel(8),
  boardSizeLevel(9),
  boardSizeLevel(10),
];
