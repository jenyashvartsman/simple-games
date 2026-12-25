import { firstPeg, type Tower } from './tower.types';

/** A Tower with every Ring on the first Peg. */
export function buildTower(ringCount: number): Tower {
  return Array.from({ length: ringCount }, () => firstPeg);
}
