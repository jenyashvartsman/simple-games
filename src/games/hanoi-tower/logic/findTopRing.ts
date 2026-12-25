import type { Peg, Ring, Tower } from './tower.types';

/** The only Ring of a Peg that can be picked up, or null when the Peg is empty. */
export function findTopRing(tower: Tower, peg: Peg): Ring | null {
  const smallestRing = tower.indexOf(peg);
  return smallestRing === -1 ? null : smallestRing;
}
