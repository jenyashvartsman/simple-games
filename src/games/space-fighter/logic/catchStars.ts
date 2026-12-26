import { isNear } from './isNear';
import { skyMeasures, type Sky } from './sky.types';

const starPowerTime = 6;

/** A Star that touches the Ship gives it Star Power. The others fall out of the Sky. */
export function catchStars(sky: Sky): Sky {
  if (sky.stars.length === 0) return sky;
  const { height, shipY, shipSize } = skyMeasures[sky.windowShape];
  const ship = { x: sky.shipX, y: shipY };
  const missed = sky.stars.filter((star) => !isNear(ship, star, shipSize * 0.75));
  return {
    ...sky,
    stars: missed.filter(({ y }) => y < height + 8),
    starPowerLeft: missed.length < sky.stars.length ? starPowerTime : sky.starPowerLeft,
  };
}
