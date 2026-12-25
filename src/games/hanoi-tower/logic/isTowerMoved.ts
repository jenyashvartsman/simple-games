import { starPeg, type Tower } from './tower.types';

/** Moved when every Ring is on the Star Peg. */
export function isTowerMoved(tower: Tower): boolean {
  return tower.every((peg) => peg === starPeg);
}
