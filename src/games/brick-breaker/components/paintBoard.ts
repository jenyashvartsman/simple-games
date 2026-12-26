import type { Brush } from '@/shared/canvas/brush.types';
import { colors } from '@/shared/theme/theme';

import { brickBreakerColors, brickColors } from '../brickBreakerColors';
import {
  ballRadius,
  boardMeasures,
  brickHeight,
  type Board,
  type Brick,
} from '../logic/board.types';
import { findBrickPlace } from '../logic/findBrickPlace';
import { findWaitingBall } from '../logic/findWaitingBall';

/** How long a Gray Brick lights up after a hit, in seconds. */
const grayHitTime = 0.15;

type BoardPainting = {
  board: Board;
  /** Px per unit of the Board. */
  scale: number;
  /** How long a Brick takes to break, in seconds. 0 for reduced motion. */
  breakTime: number;
};

/** The Bricks, with the last ones hit still breaking or lit up. */
export function paintBricks(brush: Brush, painting: BoardPainting) {
  // Breaking Bricks grow, so they are in front of the others.
  const { bricks } = painting.board;
  bricks.filter(({ isBroken }) => !isBroken).forEach((brick) => paintBrick(brush, painting, brick));
  bricks.filter(({ isBroken }) => isBroken).forEach((brick) => paintBrick(brush, painting, brick));
}

/** True while a hit Brick still changes. */
export function isAnyBrickChanging({ bricks, time }: Board, breakTime: number): boolean {
  const longest = Math.max(grayHitTime, breakTime);
  return bricks.some(({ hitAt }) => hitAt !== null && time - hitAt < longest);
}

function paintBrick(brush: Brush, { board, scale, breakTime }: BoardPainting, brick: Brick) {
  const sinceHit = brick.hitAt === null ? Infinity : board.time - brick.hitAt;
  if (brick.isBroken && sinceHit >= breakTime) return;

  const place = findBrickPlace(board, brick);
  const width = place.width * scale;
  const height = brickHeight * scale;
  const edge = Math.min(4, height * 0.14);
  const cornerRadius = Math.min(9, height * 0.31);
  const isLit = brick.kind === 'gray' && sinceHit < grayHitTime;

  let growth = 1;
  let opacity = 1;
  if (brick.isBroken) {
    const progress = 1 - (1 - sinceHit / breakTime) ** 2;
    growth = 1 + 0.35 * progress;
    opacity = 1 - progress;
  } else if (isLit && breakTime > 0) {
    growth = 0.93;
  }

  const color = brick.kind === 'gray' ? brickBreakerColors.grayBrick : brickColors[brick.kind];
  const left = -width / 2;
  const top = -height / 2;
  const middle = {
    x: (place.left + place.width / 2) * scale,
    y: (brick.top + brickHeight / 2) * scale,
  };
  brush.paintAt({ ...middle, scale: growth, opacity }, () => {
    brush.fillBox({ left, top, width, height }, cornerRadius, color.edge);
    brush.fillBox(
      { left, top, width, height: height - edge },
      cornerRadius,
      isLit ? brickBreakerColors.hitGrayBrick : color.face,
    );
    // The face is 36 wide and 30 high, with its middle at 30, 15. On narrow Bricks it shrinks.
    const faceScale = Math.min(((height - edge) * 0.92) / 30, (width * 0.9) / 36);
    brush.paintAt({ x: -30 * faceScale, y: -edge / 2 - 15 * faceScale, scale: faceScale }, () =>
      (brick.kind === 'gray' ? paintSleepingFace : paintSmilingFace)(brush),
    );
  });
}

function paintSmilingFace(brush: Brush) {
  for (const x of [20, 40]) {
    brush.fillCircle({ x, y: 11 }, 6.5, colors.surface);
    brush.fillCircle({ x: x + 1, y: 12 }, 3.4, colors.ink);
  }
  brush.drawCurve(
    { from: { x: 24, y: 20 }, toward: { x: 30, y: 26 }, to: { x: 36, y: 20 } },
    2.8,
    colors.ink,
  );
}

function paintSleepingFace(brush: Brush) {
  for (const x of [20, 40]) {
    brush.drawCurve(
      { from: { x: x - 6, y: 14 }, toward: { x, y: 20 }, to: { x: x + 6, y: 14 } },
      3.2,
      colors.ink,
    );
  }
  brush.drawCurve(
    { from: { x: 26, y: 24 }, toward: { x: 30, y: 24 }, to: { x: 34, y: 24 } },
    3.2,
    colors.ink,
  );
}

export function paintPaddleAndBall(brush: Brush, { board, scale }: BoardPainting) {
  const { paddle } = brickBreakerColors;
  const { paddleTop, paddleHeight } = boardMeasures[board.windowShape];
  const height = paddleHeight * scale;
  const box = {
    left: (board.paddleX - board.paddleWidth / 2) * scale,
    top: paddleTop * scale,
    width: board.paddleWidth * scale,
  };
  brush.fillBox({ ...box, height }, height / 2, paddle.edge);
  const faceHeight = height - Math.min(4, height * 0.22);
  brush.fillBox({ ...box, height: faceHeight }, faceHeight / 2, paddle.face);

  const { x, y } = board.ball ?? findWaitingBall(board);
  // The same face as in BallFace, 40 by 40.
  const faceScale = (ballRadius * scale) / 20;
  brush.paintAt(
    { x: (x - ballRadius) * scale, y: (y - ballRadius) * scale, scale: faceScale },
    () => {
      brush.fillCircle({ x: 20, y: 20 }, 20, brickBreakerColors.ball);
      brush.fillCircle({ x: 13, y: 16 }, 3.6, colors.ink);
      brush.fillCircle({ x: 27, y: 16 }, 3.6, colors.ink);
      brush.drawCurve(
        { from: { x: 12, y: 25 }, toward: { x: 20, y: 34 }, to: { x: 28, y: 25 } },
        3.4,
        colors.ink,
      );
    },
  );
}
