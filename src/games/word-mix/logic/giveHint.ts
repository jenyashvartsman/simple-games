import { isWordSolved } from './isWordSolved';
import type { MixedWord } from './word.types';

/**
 * Keeps the Letters that are right from the start of the Word, sends the others back to the Mix,
 * and puts in the next right Letter.
 */
export function giveHint(mixedWord: MixedWord): MixedWord {
  if (isWordSolved(mixedWord)) return mixedWord;

  const { word, mix, places } = mixedWord;
  const nextIndex = places.findIndex(
    (place, index) => place === null || mix[place] !== word[index],
  );
  const rightPlaces = places.slice(0, nextIndex);
  const nextLetter = mix.findIndex(
    (letter, mixPosition) => letter === word[nextIndex] && !rightPlaces.includes(mixPosition),
  );
  return {
    ...mixedWord,
    places: places.map((place, index) => {
      if (index < nextIndex) return place;
      return index === nextIndex ? nextLetter : null;
    }),
  };
}
