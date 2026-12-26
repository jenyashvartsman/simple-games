/** A Square's place in the Maze: counted row by row, starting with 0 at the top left. */
export type Square = number;

export type Direction = 'up' | 'left' | 'right' | 'down';

/** Joins two touching Squares. The lower Square comes first. */
export type Passage = readonly [Square, Square];

/** Stands between two touching Squares. The lower Square comes first. */
export type Wall = readonly [Square, Square];

/** How many Squares there are across and down. */
export type MazeSize = {
  columns: number;
  rows: number;
};

export type Maze = {
  size: MazeSize;
  /** Touching Squares with no Passage between them have a Wall. */
  passages: readonly Passage[];
  /** Where the Mouse starts. */
  startSquare: Square;
  cheeseSquare: Square;
};

/** A Square next to another one, and which way it is. */
export type Neighbor = {
  direction: Direction;
  square: Square;
};
