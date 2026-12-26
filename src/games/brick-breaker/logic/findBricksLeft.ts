import type { Board, Brick } from './board.types';

/** The colored Bricks that still have to be broken. */
export function findBricksLeft({ bricks }: Board): Brick[] {
  return bricks.filter(({ kind, isBroken }) => kind !== 'gray' && !isBroken);
}
