import type { Sky } from './sky.types';

/** The Life Bar is empty, so the child has to try the Wave again. */
export function isShipWornOut({ lifeLeft }: Sky): boolean {
  return lifeLeft <= 0;
}
