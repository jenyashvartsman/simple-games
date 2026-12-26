import { ballRadius, brickHeight, type Ball, type Board, type Brick } from './board.types';
import { findBrickPlace } from './findBrickPlace';

/** After this many hits on Gray Bricks in a row, the Ball turns a little to get out. */
const maxGrayHits = 9;
const grayHitsAfterTurn = 5;
const turnAngle = 0.2;

/** Breaks the Brick that the Ball touches, if any, and bounces the Ball off it. */
export function hitBrick(board: Board, ball: Ball): Board {
  const brick = board.bricks.find((other) => !other.isBroken && isTouching(board, ball, other));
  if (!brick) return { ...board, ball };

  const isGray = brick.kind === 'gray';
  const hit: Brick = { ...brick, isBroken: !isGray, hitAt: board.time };
  const grayHits = isGray ? board.grayHits + 1 : 0;
  const isCaught = grayHits > maxGrayHits;
  const bounced = bounceOffBrick(board, ball, brick);
  return {
    ...board,
    bricks: board.bricks.map((other) => (other === brick ? hit : other)),
    ball: isCaught ? turnBall(bounced, board.ballSpeed) : bounced,
    grayHits: isCaught ? grayHitsAfterTurn : grayHits,
  };
}

function isTouching(board: Board, { x, y }: Ball, brick: Brick): boolean {
  const { top } = brick;
  const bottom = top + brickHeight;
  if (y - ballRadius > bottom || y + ballRadius < top) return false;

  const { left, width } = findBrickPlace(board, brick);
  const closestX = Math.max(left, Math.min(x, left + width));
  const closestY = Math.max(top, Math.min(y, bottom));
  return Math.hypot(x - closestX, y - closestY) < ballRadius;
}

/** Sends the Ball away from the side of the Brick that it has sunk into least. */
function bounceOffBrick(board: Board, ball: Ball, brick: Brick): Ball {
  const { left, width } = findBrickPlace(board, brick);
  const fromMiddleX = ball.x - (left + width / 2);
  const fromMiddleY = ball.y - (brick.top + brickHeight / 2);
  const depthX = width / 2 - Math.abs(fromMiddleX);
  const depthY = brickHeight / 2 - Math.abs(fromMiddleY);

  if (depthX < depthY) {
    return { ...ball, speedX: Math.sign(fromMiddleX) * Math.abs(ball.speedX) };
  }
  return { ...ball, speedY: (Math.sign(fromMiddleY) || 1) * Math.abs(ball.speedY) };
}

/** Turns the Ball a little toward straight up or down, at the same speed. */
function turnBall(ball: Ball, speed: number): Ball {
  const angle =
    Math.atan2(ball.speedX, Math.abs(ball.speedY)) + (ball.speedX > 0 ? -turnAngle : turnAngle);
  return {
    ...ball,
    speedX: speed * Math.sin(angle),
    speedY: Math.sign(ball.speedY) * speed * Math.cos(angle),
  };
}
