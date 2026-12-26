import { brickGap, type Board, type Brick } from './board.types';

const spaceBesideBricks = 3;

/** Where a Brick starts and how wide it is. Bricks stretch with the Board. */
export function findBrickPlace({ width: boardWidth }: Board, { column, columns }: Brick) {
  const width = (boardWidth - spaceBesideBricks * 2 - brickGap * (columns - 1)) / columns;
  return { left: spaceBesideBricks + column * (width + brickGap), width };
}
