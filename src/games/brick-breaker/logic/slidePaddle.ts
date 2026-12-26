import type { Board } from './board.types';

const spaceBesidePaddle = 1;

/** Moves the middle of the Paddle, but never off the Board. */
export function slidePaddle(board: Board, x: number): Board {
  const nearest = spaceBesidePaddle + board.paddleWidth / 2;
  return { ...board, paddleX: Math.min(board.width - nearest, Math.max(nearest, x)) };
}
