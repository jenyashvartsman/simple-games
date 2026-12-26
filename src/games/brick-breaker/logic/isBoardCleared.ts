import type { Board } from './board.types';

/** Every colored Brick is broken. Gray Bricks stay. */
export function isBoardCleared({ bricks }: Board): boolean {
  return bricks.every(({ kind, isBroken }) => kind === 'gray' || isBroken);
}
