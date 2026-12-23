/** One capital letter, A to Z. */
export type Letter = string;

/** A Word in capitals, such as "FOX". */
export type Word = string;

/** The Letters of a Word in a random order. */
export type Mix = readonly Letter[];

/**
 * Which Letter of the Mix is in a Place, counted from 0, or null while the Place is empty.
 * A position rather than the Letter itself, so two of the same Letter can be told apart.
 */
export type Place = number | null;

/** A Word the child is putting back together. */
export type MixedWord = {
  word: Word;
  mix: Mix;
  /** One per Letter of the Word, in reading order. */
  places: readonly Place[];
};
