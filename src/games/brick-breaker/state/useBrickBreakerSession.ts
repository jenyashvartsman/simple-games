import { useEffect, useEffectEvent, useReducer, useRef } from 'react';

import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { Result } from '../../game.types';
import type { BrickBreakerLevel } from '../brickBreakerLevels';
import type { Board } from '../logic/board.types';
import { buildBoard } from '../logic/buildBoard';
import { findBricksLeft } from '../logic/findBricksLeft';
import { launchBall } from '../logic/launchBall';
import { moveBall } from '../logic/moveBall';
import { resizeBoard } from '../logic/resizeBoard';
import { slidePaddle } from '../logic/slidePaddle';
import { brickBreakerReducer, isLastBoard } from './brickBreakerReducer';

/** Only says that the level is finished: Brick Breaker measures nothing. */
const finishedResult: Result = 1;

/** One Play Session of Brick Breaker: every Board of the level, in order. */
export function useBrickBreakerSession(
  { boards, rules }: BrickBreakerLevel,
  windowShape: WindowShape,
  onFinish: (result: Result) => void,
) {
  const makeBoard = (boardIndex: number, shape: WindowShape) =>
    buildBoard(boards[shape][boardIndex], { shape, ...rules[shape] });

  // It changes on every frame, so it is painted directly, without rendering any component.
  const board = useRef<Board>(null);
  const [session, dispatch] = useReducer(brickBreakerReducer, null, () => ({
    boardIndex: 0,
    boardCount: boards[windowShape].length,
    shape: windowShape,
    stage: 'waiting' as const,
    bricksLeft: findBricksLeft(makeBoard(0, windowShape)).length,
    drops: 0,
  }));
  const { boardIndex, stage } = session;
  const isFinished = stage === 'cleared' && isLastBoard(session);

  const finish = useEffectEvent(() => onFinish(finishedResult));
  // Runs once per Play Session: Play again starts with every Brick in place.
  useEffect(() => {
    if (isFinished) finish();
  }, [isFinished]);

  const getBoard = () => (board.current ??= makeBoard(boardIndex, session.shape));

  const openBoard = (index: number) => {
    const { width } = getBoard();
    const newBoard = makeBoard(index, windowShape);
    // On a turned window the width changes too, after the next render.
    board.current = windowShape === session.shape ? resizeBoard(newBoard, width) : newBoard;
    const bricksLeft = findBricksLeft(newBoard).length;
    dispatch({ type: 'openBoard', boardIndex: index, shape: windowShape, bricksLeft });
  };

  return {
    ...session,
    isFinished,
    /** The Board as it is now. Only for painting and touching it, never for rendering. */
    getBoard,
    fitBoard: (width: number) => {
      board.current = resizeBoard(getBoard(), width);
    },
    slidePaddleTo: (x: number) => {
      board.current = slidePaddle(getBoard(), x);
    },
    launchBall: () => {
      if (stage !== 'waiting') return;
      board.current = launchBall(getBoard());
      dispatch({ type: 'launchBall' });
    },
    /** Moves the Ball for one frame. */
    playFrame: (seconds: number) => {
      const before = getBoard();
      const after = moveBall(before, seconds, Math.random);
      board.current = after;
      if (after.bricks !== before.bricks) {
        dispatch({ type: 'breakBricks', bricksLeft: findBricksLeft(after).length });
      }
      if (after.drops !== before.drops) dispatch({ type: 'dropBall', drops: after.drops });
    },
    startOver: () => openBoard(boardIndex),
    nextBoard: () => {
      // A quick second tap must not skip a Board.
      if (stage === 'cleared' && !isLastBoard(session)) openBoard(boardIndex + 1);
    },
    playAgain: () => openBoard(0),
  };
}

export type BrickBreakerPlaySession = ReturnType<typeof useBrickBreakerSession>;
