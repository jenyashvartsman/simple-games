import { ballRadius, boardMeasures, type Ball, type Board, type PickRandom } from './board.types';
import { bounceOffPaddle } from './bounceOffPaddle';
import { hitBrick } from './hitBrick';
import { isBoardCleared } from './isBoardCleared';

/** The Ball moves in short hops, so that a fast one never jumps through a Brick. */
const maxHop = 1.2;

/** How far below the Board the Ball falls before it is back on the Paddle. */
const dropDepth = 4;

/** Moves the Ball for a short time, with everything it hits on its way. */
export function moveBall(board: Board, seconds: number, pickRandom: PickRandom): Board {
  if (!board.ball) return board;
  const hops = Math.ceil((board.ballSpeed * seconds) / maxHop);
  let moved: Board = { ...board, time: board.time + seconds };

  for (let hop = 0; hop < hops && moved.ball; hop++) {
    moved = bounceOffPaddle(moved, hopBall(moved.ball, moved.width, seconds / hops), pickRandom);
    if (moved.ball) moved = hitBrick(moved, moved.ball);
    if (isBoardCleared(moved)) return { ...moved, ball: null };
    if (moved.ball && moved.ball.y > boardMeasures[moved.windowShape].height + dropDepth) {
      return { ...moved, ball: null, drops: moved.drops + 1 };
    }
  }
  return moved;
}

/** One straight hop, bouncing off the sides and the top. */
function hopBall({ x, y, speedX, speedY }: Ball, boardWidth: number, seconds: number): Ball {
  const next = { x: x + speedX * seconds, y: y + speedY * seconds, speedX, speedY };
  const right = boardWidth - ballRadius;
  if (next.x < ballRadius) {
    next.x = ballRadius;
    next.speedX = Math.abs(speedX);
  }
  if (next.x > right) {
    next.x = right;
    next.speedX = -Math.abs(speedX);
  }
  if (next.y < ballRadius) {
    next.y = ballRadius;
    next.speedY = Math.abs(speedY);
  }
  return next;
}
