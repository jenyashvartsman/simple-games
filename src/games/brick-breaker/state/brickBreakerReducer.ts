import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { BrickShape } from '../shapes/brickShape.types';

/** What the texts and buttons show. The moving Board itself is not kept here. */
export type BrickBreakerSession = {
  /** The Shape of every Board in the Play Session, in order. */
  shapes: readonly BrickShape[];
  /** The Board the child plays, counted from 0. */
  boardIndex: number;
  /** Which window the Board was made for. */
  windowShape: WindowShape;
  /** The Ball waits on the Paddle or flies, or no colored Bricks are left. */
  stage: 'waiting' | 'flying' | 'cleared';
  bricksLeft: number;
  drops: number;
};

export type BrickBreakerAction =
  | ({ type: 'openBoard' } & Pick<
      BrickBreakerSession,
      'shapes' | 'boardIndex' | 'windowShape' | 'bricksLeft'
    >)
  | { type: 'launchBall' }
  | { type: 'breakBricks'; bricksLeft: number }
  | { type: 'dropBall'; drops: number };

export function isLastBoard({ shapes, boardIndex }: BrickBreakerSession): boolean {
  return boardIndex === shapes.length - 1;
}

export function brickBreakerReducer(
  session: BrickBreakerSession,
  action: BrickBreakerAction,
): BrickBreakerSession {
  switch (action.type) {
    case 'openBoard': {
      const { shapes, boardIndex, windowShape, bricksLeft } = action;
      return {
        ...session,
        shapes,
        boardIndex,
        windowShape,
        bricksLeft,
        stage: 'waiting',
        drops: 0,
      };
    }
    case 'launchBall':
      return { ...session, stage: 'flying' };
    case 'breakBricks': {
      const { bricksLeft } = action;
      return { ...session, bricksLeft, stage: bricksLeft === 0 ? 'cleared' : session.stage };
    }
    case 'dropBall':
      return { ...session, drops: action.drops, stage: 'waiting' };
  }
}
