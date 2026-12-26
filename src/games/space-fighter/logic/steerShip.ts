import { skyMeasures, type Sky } from './sky.types';

/** Sends the Ship to a place, but never out of the Sky. A waiting Ship is there at once. */
export function steerShip(sky: Sky, x: number): Sky {
  const nearest = skyMeasures[sky.windowShape].shipSize * 0.46;
  const shipTargetX = Math.min(sky.width - nearest, Math.max(nearest, x));
  return { ...sky, shipTargetX, shipX: sky.isStarted ? sky.shipX : shipTargetX };
}
