import { inRandomOrder } from '@/shared/random/inRandomOrder';

import type { MixedWord, Word } from './word.types';

/** Mixes up the Letters of a Word, with every Place empty. The Mix never spells the Word. */
export function mixLetters(word: Word): MixedWord {
  const letters = [...word];

  let mix: string[];
  do {
    mix = inRandomOrder(letters);
  } while (mix.join('') === word);
  return { word, mix, places: letters.map(() => null) };
}
