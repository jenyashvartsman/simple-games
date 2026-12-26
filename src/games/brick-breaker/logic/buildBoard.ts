import type { WindowShape } from '@/shared/theme/useWindowShape';

import {
  boardMeasures,
  brickGap,
  brickHeight,
  type Board,
  type BoardPlan,
  type BoardRules,
  type Brick,
} from './board.types';

const spaceAboveBricks = 4;

/** A new Board with every Brick in place, and the Ball waiting on the Paddle in the middle. */
export function buildBoard(
  plan: BoardPlan,
  { windowShape, ...rules }: BoardRules & { windowShape: WindowShape },
): Board {
  const { minWidth } = boardMeasures[windowShape];
  return {
    windowShape,
    width: minWidth,
    bricks: plan.flatMap(layBrickRow),
    ...rules,
    paddleX: minWidth / 2,
    ball: null,
    drops: 0,
    time: 0,
    grayHits: 0,
  };
}

function layBrickRow(row: string, rowIndex: number): Brick[] {
  const top = spaceAboveBricks + rowIndex * (brickHeight + brickGap);
  return [...row].flatMap((mark, column) =>
    mark === '.'
      ? []
      : {
          kind: mark === 'X' ? 'gray' : Number(mark) - 1,
          column,
          columns: row.length,
          top,
          isBroken: false,
          hitAt: null,
        },
  );
}
