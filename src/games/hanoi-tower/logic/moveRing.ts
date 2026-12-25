import type { Move, Tower } from './tower.types';

/** The Tower after a Move. Check it with `canPutRing` first. */
export function moveRing(tower: Tower, { ring, peg }: Move): Tower {
  return tower.map((currentPeg, position) => (position === ring ? peg : currentPeg));
}
