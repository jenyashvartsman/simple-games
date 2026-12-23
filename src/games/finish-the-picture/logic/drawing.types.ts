/** A place on the Sheet. */
export type Point = { x: number; y: number };

/** What the child draws without lifting the finger. */
export type Line = readonly [Point, ...Point[]];

/** How well a finished Picture matches. Everyone gets at least one. */
export type Stars = 1 | 2 | 3;
