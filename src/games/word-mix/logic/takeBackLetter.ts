import { isWordSolved } from './isWordSolved';
import type { MixedWord } from './word.types';

/** Empties a Place, so its Letter is back in the Mix. A solved Word stays as it is. */
export function takeBackLetter(mixedWord: MixedWord, placeIndex: number): MixedWord {
  if (isWordSolved(mixedWord)) return mixedWord;

  const places = mixedWord.places.map((place, index) => (index === placeIndex ? null : place));
  return { ...mixedWord, places };
}
