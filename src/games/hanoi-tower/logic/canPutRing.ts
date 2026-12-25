import { findTopRing } from './findTopRing';
import type { Peg, Ring, Tower } from './tower.types';

/** Whether a picked up Ring may go on a Peg. It can always go back where it was. */
export function canPutRing(tower: Tower, ring: Ring, peg: Peg): boolean {
  const topRing = findTopRing(tower, peg);
  return topRing === null || topRing >= ring;
}
