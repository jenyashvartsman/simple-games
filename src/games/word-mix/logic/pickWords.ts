import { inRandomOrder } from '@/shared/random/inRandomOrder';

import type { Word } from './word.types';

const wordsPerSession = 5;

/** Picks the Words of one Play Session at random. They are all different. */
export function pickWords(wordList: readonly Word[]): Word[] {
  return inRandomOrder(wordList).slice(0, wordsPerSession);
}
