import type { WindowShape } from '@/shared/theme/useWindowShape';

/** What the texts and buttons show. The moving Board itself is not kept here. */
export type BrickBreakerSession = {
  /** The Board the child plays, counted from 0. */
  boardIndex: number;
  boardCount: number;
  /** Which window the Board was made for. */
  shape: WindowShape;
  /** The Ball waits on the Paddle or flies, or no colored Bricks are left. */
  stage: 'waiting' | 'flying' | 'cleared';
  bricksLeft: number;
  drops: number;
};

export type BrickBreakerAction =
  | { type: 'openBoard'; boardIndex: number; shape: WindowShape; bricksLeft: number }
  | { type: 'launchBall' }
  | { type: 'breakBricks'; bricksLeft: number }
  | { type: 'dropBall'; drops: number };

export function isLastBoard({ boardIndex, boardCount }: BrickBreakerSession): boolean {
  return boardIndex === boardCount - 1;
}

export function brickBreakerReducer(
  session: BrickBreakerSession,
  action: BrickBreakerAction,
): BrickBreakerSession {
  switch (action.type) {
    case 'openBoard': {
      const { boardIndex, shape, bricksLeft } = action;
      return { ...session, boardIndex, shape, bricksLeft, stage: 'waiting', drops: 0 };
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
