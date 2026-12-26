import { bumpShip } from './bumpShip';
import { catchStars } from './catchStars';
import { dropGoo } from './dropGoo';
import { flyShip } from './flyShip';
import { hitAliens } from './hitAliens';
import { isShipWornOut } from './isShipWornOut';
import { isWaveCleared } from './isWaveCleared';
import { moveAliens } from './moveAliens';
import { moveFlyingThings } from './moveFlyingThings';
import type { PickRandom, Sky } from './sky.types';
import { zapUp } from './zapUp';

/** Moves everything in the Sky for a short time, at most about 0.034 seconds. */
export function moveSky(sky: Sky, seconds: number, pickRandom: PickRandom): Sky {
  if (!sky.isStarted || seconds <= 0 || isWaveCleared(sky) || isShipWornOut(sky)) return sky;
  let moved = flyShip({ ...sky, time: sky.time + seconds }, seconds);
  moved = moveFlyingThings(zapUp(moved, seconds), seconds);
  moved = dropGoo(moveAliens(moved, seconds, pickRandom), seconds, pickRandom);
  moved = hitAliens(moved);
  // Nothing can bump the Ship at the moment the last Alien goes.
  return isWaveCleared(moved) ? moved : bumpShip(catchStars(moved));
}
