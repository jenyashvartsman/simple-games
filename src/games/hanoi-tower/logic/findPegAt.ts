import type { Peg } from './tower.types';

/** The Peg closest to a place on the Stand, given in percent from the left. */
export function findPegAt(x: number): Peg {
  if (x < 34) return 0;
  return x < 66 ? 1 : 2;
}
