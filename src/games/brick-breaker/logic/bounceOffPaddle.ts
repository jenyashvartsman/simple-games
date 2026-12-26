import { aimBall } from './aimBall';
import { ballRadius, boardMeasures, type Ball, type Board, type PickRandom } from './board.types';
import { findBrickPlace } from './findBrickPlace';
import { findBricksLeft } from './findBricksLeft';

/** How far the Ball may already have sunk into the Paddle and still be saved. */
const paddleDepth = 4;

/** Never straight up, or the Ball could get stuck on a Gray Brick. */
const minAngle = 0.14;
const maxAngle = 1;
const maxAimedAngle = 1.1;

/** With fewer colored Bricks than this, the Paddle helps to hit one of them. */
const helpBelow = 7;
const helpChance = 0.7;

/** Bounces a falling Ball that touches the Paddle. */
export function bounceOffPaddle(board: Board, ball: Ball, pickRandom: PickRandom): Board {
  const { paddleTop } = boardMeasures[board.windowShape];
  const halfPaddle = board.paddleWidth / 2;
  const fromMiddle = ball.x - board.paddleX;
  const isTouching =
    ball.speedY > 0 &&
    ball.y + ballRadius >= paddleTop &&
    ball.y < paddleTop + paddleDepth &&
    Math.abs(fromMiddle) < halfPaddle + ballRadius;
  if (!isTouching) return { ...board, ball };

  const angle =
    aimAtLastBricks(board, ball, pickRandom) ?? findBounceAngle(fromMiddle / halfPaddle);
  const onPaddle = { x: ball.x, y: paddleTop - ballRadius };
  return { ...board, ball: aimBall(onPaddle, angle, board.ballSpeed), grayHits: 0 };
}

/** The further from the middle of the Paddle, the wider the bounce. */
function findBounceAngle(fromMiddle: number): number {
  const side = fromMiddle < 0 ? -1 : 1;
  return side * Math.min(maxAngle, Math.max(minAngle, Math.abs(fromMiddle)));
}

function aimAtLastBricks(board: Board, ball: Ball, pickRandom: PickRandom): number | null {
  const bricksLeft = findBricksLeft(board);
  if (bricksLeft.length >= helpBelow || pickRandom() >= helpChance) return null;

  const brick = bricksLeft[Math.floor(pickRandom() * bricksLeft.length)];
  const { left, width } = findBrickPlace(board, brick);
  const angle = Math.atan2(
    left + width / 2 - ball.x,
    boardMeasures[board.windowShape].paddleTop - brick.top,
  );
  return Math.min(maxAimedAngle, Math.max(-maxAimedAngle, angle));
}
