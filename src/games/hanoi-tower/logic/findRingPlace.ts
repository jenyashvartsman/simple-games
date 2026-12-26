import type { Peg, Ring, Tower } from './tower.types';

/** A place on the Stand, in percent of its size, from the left and from the bottom. */
export type StandPlace = { x: number; y: number };

/** Where the bottom Ring of a Peg rests. */
const baseTop = 12;
/** Keeps a dragged Ring on the Stand. */
const dragLimits = { left: 14, right: 86 };

const biggestRingWidth = 30.5;

/** What depends on the shape of the Stand on the screen. */
export type StandShape = {
  /** Wide Stands have higher Rings with a narrower smallest one, so that faces fit on them. */
  isWide: boolean;
  /** The highest a lifted Ring can reach, so that it does not cover the message. */
  ringLimit: number;
};

export function findPegCenter(peg: Peg): number {
  return 18 + peg * 32;
}

/** Taller Towers have flatter Rings, so they all fit on a Peg. */
function findRingHeight(ringCount: number, { isWide }: StandShape): number {
  if (!isWide) return 13 - ringCount * 0.5;
  // Five Rings of 11.2 are as high as fits.
  return Math.max(11.2, 21 - ringCount * 2);
}

/** In percent of the Stand. */
export function findRingSize(
  ringCount: number,
  ring: Ring,
  shape: StandShape,
): { width: number; height: number } {
  const smallestRingWidth = shape.isWide ? 15 : 18;
  const sizeStep = (biggestRingWidth - smallestRingWidth) / (ringCount - 1);
  return {
    width: smallestRingWidth + sizeStep * ring,
    height: findRingHeight(ringCount, shape),
  };
}

/** The center of a Ring that lies on its Peg. */
export function findRingPlace(tower: Tower, ring: Ring, shape: StandShape): StandPlace {
  const ringsBelow = tower.filter((peg, other) => peg === tower[ring] && other > ring).length;
  const height = findRingHeight(tower.length, shape);
  return { x: findPegCenter(tower[ring]), y: baseTop + (ringsBelow + 0.5) * height };
}

/** The center of a Ring that a tap picked up. */
export function findWaitingPlace(tower: Tower, ring: Ring, shape: StandShape): StandPlace {
  const { ringLimit } = shape;
  return {
    x: findPegCenter(tower[ring]),
    y: ringLimit - findRingHeight(tower.length, shape) / 2,
  };
}

/** The closest place on the Stand a Ring can be dragged to. */
export function keepOnStand(
  { x, y }: StandPlace,
  ringHeight: number,
  ringLimit: number,
): StandPlace {
  const { left, right } = dragLimits;
  return {
    x: Math.min(right, Math.max(left, x)),
    y: Math.min(ringLimit - ringHeight / 2, Math.max(baseTop + ringHeight / 2, y)),
  };
}
