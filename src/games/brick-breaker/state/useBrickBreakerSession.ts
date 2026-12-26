import { useEffect, useEffectEvent, useReducer, useRef } from 'react';

import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { Result } from '../../game.types';
import type { BrickBreakerLevel } from '../brickBreakerLevels';
import type { Board } from '../logic/board.types';
import { buildBoard } from '../logic/buildBoard';
import { findBricksLeft } from '../logic/findBricksLeft';
import { launchBall } from '../logic/launchBall';
import { moveBall } from '../logic/moveBall';
import { pickShapes } from '../logic/pickShapes';
import { resizeBoard } from '../logic/resizeBoard';
import { slidePaddle } from '../logic/slidePaddle';
import type { BrickShape } from '../shapes/brickShape.types';
import { brickBreakerReducer, isLastBoard } from './brickBreakerReducer';

/** Only says that the level is finished: Brick Breaker measures nothing. */
const finishedResult: Result = 1;

/** One Play Session of Brick Breaker: Boards with random Shapes of the level. */
export function useBrickBreakerSession(
  { shapes: levelShapes, rules }: BrickBreakerLevel,
  currentWindow: WindowShape,
  onFinish: (result: Result) => void,
) {
  const makeBoard = ({ plans }: BrickShape, windowShape: WindowShape) =>
    buildBoard(plans[windowShape], { windowShape, ...rules[windowShape] });

  // It changes on every frame, so it is painted directly, without rendering any component.
  const board = useRef<Board>(null);
  const [session, dispatch] = useReducer(brickBreakerReducer, levelShapes, (all) => {
    const shapes = pickShapes(all);
    return {
      shapes,
      boardIndex: 0,
      windowShape: currentWindow,
      stage: 'waiting' as const,
      bricksLeft: findBricksLeft(makeBoard(shapes[0], currentWindow)).length,
      drops: 0,
    };
  });
  const { shapes, boardIndex, stage } = session;
  const isFinished = stage === 'cleared' && isLastBoard(session);

  const finish = useEffectEvent(() => onFinish(finishedResult));
  // Runs once per Play Session: Play again starts with every Brick in place.
  useEffect(() => {
    if (isFinished) finish();
  }, [isFinished]);

  const getBoard = () => (board.current ??= makeBoard(shapes[boardIndex], session.windowShape));

  const openBoard = (index: number, newShapes = shapes) => {
    const { width } = getBoard();
    const newBoard = makeBoard(newShapes[index], currentWindow);
    // On a turned window the width changes too, after the next render.
    board.current = currentWindow === session.windowShape ? resizeBoard(newBoard, width) : newBoard;
    const bricksLeft = findBricksLeft(newBoard).length;
    dispatch({
      type: 'openBoard',
      shapes: newShapes,
      boardIndex: index,
      windowShape: currentWindow,
      bricksLeft,
    });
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
    playAgain: () => openBoard(0, pickShapes(levelShapes)),
  };
}

export type BrickBreakerPlaySession = ReturnType<typeof useBrickBreakerSession>;
