import { findAlienPlace } from './findAlienPlace';
import { isNear } from './isNear';
import { skyMeasures, type Sky } from './sky.types';

const dizzyTime = 0.9;
const safeTime = 3;

/**
 * Goo or a diving Alien that touches the Ship makes it dizzy and takes a part of its Life Bar,
 * unless it was just bumped.
 */
export function bumpShip(sky: Sky): Sky {
  const { height, shipY, shipSize } = skyMeasures[sky.windowShape];
  const ship = { x: sky.shipX, y: shipY };
  const missed = sky.goo.filter((goo) => !isNear(ship, goo, shipSize * 0.42));
  const isTouchedByAlien = sky.aliens.some((alien) => {
    if (alien.hits <= 0 || alien.color === 'big' || !alien.dive) return false;
    const place = findAlienPlace(sky, alien);
    return isNear(ship, place, (shipSize + place.size) * 0.36);
  });
  const isTouched = isTouchedByAlien || missed.length < sky.goo.length;
  const goo = missed.filter(({ y }) => y < height + 6);
  if (!isTouched || sky.safeLeft > 0) return { ...sky, goo };
  return {
    ...sky,
    goo,
    bumps: sky.bumps + 1,
    lifeLeft: sky.lifeLeft - 1,
    dizzyLeft: dizzyTime,
    safeLeft: safeTime,
  };
}
