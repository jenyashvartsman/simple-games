/** A Ring by its size, counted from 0 for the smallest. */
export type Ring = number;

export type Peg = 0 | 1 | 2;

/** From left to right. */
export const pegs: readonly Peg[] = [0, 1, 2];

export const firstPeg: Peg = 0;
export const starPeg: Peg = 2;

/** The Peg each Ring is on, smallest Ring first. The order on a Peg follows from the sizes. */
export type Tower = readonly Peg[];

/** Putting the Top Ring of one Peg on another. */
export type Move = { ring: Ring; peg: Peg };
