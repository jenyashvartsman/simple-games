import type { MixedWord } from './word.types';

/** Solved when every Place has the right Letter. Two of the same Letter can be in either order. */
export function isWordSolved({ word, mix, places }: MixedWord): boolean {
  return places.every((place, index) => place !== null && mix[place] === word[index]);
}
