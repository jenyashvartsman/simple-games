/** A place on the Sheet. */
export type Point = { x: number; y: number };

/** Where a Dot is on the Sheet, and where the middle of its Number is. */
export type Dot = readonly [x: number, y: number, numberX: number, numberY: number];

/** How far the child is with one Hidden Picture. Dots are counted from 0. */
export type JoinedDots = {
  /** How many Dots are joined. This is also the position of the Next Dot. */
  joinedCount: number;
  /** The later Dot the child tapped instead of the Next Dot. */
  wrongDot: number | null;
  /** True from a Hint until the Next Dot is joined. */
  isHinted: boolean;
};

export const noDotsJoined: JoinedDots = { joinedCount: 0, wrongDot: null, isHinted: false };
