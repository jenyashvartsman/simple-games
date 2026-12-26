import { isWordSolved } from './isWordSolved';
import type { MixedWord } from './word.types';

/**
 * Puts a Letter in the chosen Place, or back in the Mix with null. A Letter that was already in
 * that Place goes where the dropped one came from: its old Place, or the Mix.
 */
export function dropLetter(
  mixedWord: MixedWord,
  mixPosition: number,
  placeIndex: number | null,
): MixedWord {
  const { places } = mixedWord;
  const oldIndex = places.indexOf(mixPosition);
  const cameFrom = oldIndex === -1 ? null : oldIndex;
  if (isWordSolved(mixedWord) || cameFrom === placeIndex) return mixedWord;

  const letterInTheWay = placeIndex === null ? null : places[placeIndex];
  return {
    ...mixedWord,
    places: places.map((place, index) => {
      if (index === placeIndex) return mixPosition;
      return index === cameFrom ? letterInTheWay : place;
    }),
  };
}
