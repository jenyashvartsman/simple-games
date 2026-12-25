import type { Peg, Ring, Tower } from './tower.types';

/** A place on the Stand, in percent of its size, from the left and from the bottom. */
export type StandPlace = { x: number; y: number };

/** Where the bottom Ring of a Peg rests. */
const baseTop = 12;
/** Where a Ring waits after a tap picked it up. */
const waitingHeight = 90;
/** Keeps a dragged Ring on the Stand. */
const dragLimits = { left: 14, right: 86, top: 91 };

const smallestRingWidth = 15;
const biggestRingWidth = 30.5;

export function findPegCenter(peg: Peg): number {
  return 18 + peg * 32;
}

/** In percent of the Stand. Taller Towers have flatter Rings, so they all fit on a Peg. */
export function findRingSize(ringCount: number, ring: Ring): { width: number; height: number } {
  const sizeStep = (biggestRingWidth - smallestRingWidth) / (ringCount - 1);
  return { width: smallestRingWidth + sizeStep * ring, height: 19.5 - ringCount * 1.5 };
}

/** The center of a Ring that lies on its Peg. */
export function findRingPlace(tower: Tower, ring: Ring): StandPlace {
  const ringsBelow = tower.filter((peg, other) => peg === tower[ring] && other > ring).length;
  const { height } = findRingSize(tower.length, ring);
  return { x: findPegCenter(tower[ring]), y: baseTop + (ringsBelow + 0.5) * height };
}

/** The center of a Ring that a tap picked up. */
export function findWaitingPlace(tower: Tower, ring: Ring): StandPlace {
  return { x: findPegCenter(tower[ring]), y: waitingHeight };
}

/** The closest place on the Stand a Ring can be dragged to. */
export function keepOnStand({ x, y }: StandPlace, ringHeight: number): StandPlace {
  const { left, right, top } = dragLimits;
  return {
    x: Math.min(right, Math.max(left, x)),
    y: Math.min(top, Math.max(baseTop + ringHeight / 2, y)),
  };
}
