import type { Board } from './board.types';

/** Makes the Board wider or narrower, with everything on it in the same place. */
export function resizeBoard(board: Board, width: number): Board {
  if (width === board.width) return board;
  const growth = width / board.width;
  const { ball, paddleX } = board;
  return {
    ...board,
    width,
    paddleX: paddleX * growth,
    ball: ball && { ...ball, x: ball.x * growth },
  };
}
