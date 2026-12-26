import { aimBall } from './aimBall';
import type { Board } from './board.types';
import { findWaitingBall } from './findWaitingBall';

const launchAngle = 0.35;

/** Sends a waiting Ball up, toward the middle of the Board. */
export function launchBall(board: Board): Board {
  if (board.ball) return board;
  const angle = board.paddleX > board.width / 2 ? -launchAngle : launchAngle;
  return { ...board, ball: aimBall(findWaitingBall(board), angle, board.ballSpeed) };
}
