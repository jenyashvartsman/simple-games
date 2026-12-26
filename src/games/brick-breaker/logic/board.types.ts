import type { WindowShape } from '@/shared/theme/useWindowShape';

/** One of the Brick colors, counted from 0, or a Gray Brick that never breaks. */
export type BrickKind = number | 'gray';

/** The Bricks of a Board, one text per row: 1 to 5 is a color, X a Gray Brick and . a gap. */
export type BoardPlan = readonly string[];

export type Brick = {
  kind: BrickKind;
  /** Its place in the row, counted from 0, and how many places the row has. */
  column: number;
  columns: number;
  top: number;
  isBroken: boolean;
  /** Time on the Board when the Ball last touched it. */
  hitAt: number | null;
};

export type Ball = {
  x: number;
  y: number;
  /** Distance per second. */
  speedX: number;
  speedY: number;
};

/**
 * Everything on a Board. Places are measured from the top left, in units of which the Board is
 * always 200 high, or 130 if it was made for a wide window.
 */
export type Board = {
  windowShape: WindowShape;
  width: number;
  bricks: readonly Brick[];
  paddleWidth: number;
  /** The middle of the Paddle. */
  paddleX: number;
  ballSpeed: number;
  /** Null while it waits on the Paddle. */
  ball: Ball | null;
  drops: number;
  /** Seconds the Ball has been in the air. */
  time: number;
  /** Hits on Gray Bricks since the Ball last broke a Brick or touched the Paddle. */
  grayHits: number;
};

/** What a level decides about its Boards. */
export type BoardRules = { paddleWidth: number; ballSpeed: number };

/** A number from 0 up to 1, such as `Math.random`. */
export type PickRandom = () => number;

/** The width depends on the window, within limits that keep the Board playable. */
export const boardMeasures = {
  tall: { height: 200, paddleTop: 181, paddleHeight: 5, minWidth: 85, maxWidth: 150 },
  wide: { height: 130, paddleTop: 117, paddleHeight: 4.7, minWidth: 170, maxWidth: 310 },
} as const;

export const ballRadius = 3;
export const brickHeight = 8;
export const brickGap = 1.4;
