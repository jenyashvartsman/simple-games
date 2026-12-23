import type { MixedWord } from './word.types';

/** Puts a Letter of the Mix in the first empty Place. Does nothing if it is already in one. */
export function placeLetter(mixedWord: MixedWord, mixPosition: number): MixedWord {
  const firstEmpty = mixedWord.places.indexOf(null);
  if (firstEmpty === -1 || mixedWord.places.includes(mixPosition)) return mixedWord;

  const places = [...mixedWord.places];
  places[firstEmpty] = mixPosition;
  return { ...mixedWord, places };
}
