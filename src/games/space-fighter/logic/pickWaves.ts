import { inRandomOrder } from '@/shared/random/inRandomOrder';

import type { Wave } from '../waves/wave.types';

const plainWavesPerSession = 2;

/** Different random Waves for one Play Session. The last one has a Big Alien. */
export function pickWaves(waves: readonly Wave[]): Wave[] {
  const mixed = inRandomOrder(waves);
  const plain = mixed.filter(({ hasBigAlien }) => !hasBigAlien);
  const big = mixed.filter(({ hasBigAlien }) => hasBigAlien);
  return [...plain.slice(0, plainWavesPerSession), ...big.slice(0, 1)];
}
