import { ballRadius, boardShapes, type Board } from './board.types';

/** Where the Ball sits before it is launched. */
export function findWaitingBall({ shape, paddleX }: Board) {
  return { x: paddleX, y: boardShapes[shape].paddleTop - ballRadius };
}
