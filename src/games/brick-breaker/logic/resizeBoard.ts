import { boardShapes, type Board } from './board.types';

/** Makes the Board as wide as fits a space of this shape, with everything on it in the same place. */
export function resizeBoard(board: Board, space: { width: number; height: number }): Board {
  const { height, minWidth, maxWidth } = boardShapes[board.shape];
  const fullWidth = (height * space.width) / space.height;
  const width = Math.min(maxWidth, Math.max(minWidth, fullWidth));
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
