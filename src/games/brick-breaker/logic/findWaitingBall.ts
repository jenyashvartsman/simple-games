import { ballRadius, boardMeasures, type Board } from './board.types';

/** Where the Ball sits before it is launched. */
export function findWaitingBall({ windowShape, paddleX }: Board) {
  return { x: paddleX, y: boardMeasures[windowShape].paddleTop - ballRadius };
}
