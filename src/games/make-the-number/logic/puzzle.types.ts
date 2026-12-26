export type Sign = '+' | '−' | '×';

/** What a level's Puzzles are made of. */
export type PuzzleRules = {
  signs: readonly Sign[];
  /** How many Numbers the child can pick from. */
  numbersShown: number;
  /** How many of them the Answer needs. */
  numbersUsed: number;
  numberRange: Range;
  targetRange: Range;
};

/** Both ends are included. */
export type Range = { from: number; to: number };

/**
 * The child's row of Places. Each Sign stands after the Number with the same index.
 * An empty Place is null.
 */
export type Answer = {
  numbers: readonly (number | null)[];
  signs: readonly (Sign | null)[];
};

/** An Answer with something in every Place. */
export type FullAnswer = {
  numbers: readonly number[];
  signs: readonly Sign[];
};

/** What the child drags. `fromIndex` is the Place it was in, or null if it was in none. */
export type DraggedPiece =
  { type: 'number'; number: number } | { type: 'sign'; sign: Sign; fromIndex: number | null };

export type Puzzle = {
  target: number;
  /** The Numbers to pick from. They are all different. */
  numbers: readonly number[];
  /** The Signs to pick from. With only one, it is already in every Place and stays there. */
  signs: readonly Sign[];
  /** One Answer that makes the Target. There are often others. */
  knownAnswer: FullAnswer;
  answer: Answer;
};
