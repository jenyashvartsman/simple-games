import { findAlienPlace, type AlienPlace } from './findAlienPlace';
import { isNear } from './isNear';
import type { Alien, Burst, Point, Sky, Zap } from './sky.types';

const hurtTime = 0.12;

/** How far outside the Sky a Zap is forgotten. */
const outside = 4;

/** Every Zap that touches an Alien hits it. The last hit leaves a burst, and sometimes a Star. */
export function hitAliens(sky: Sky): Sky {
  const aliens = [...sky.aliens];
  const places = aliens.map((alien) => (alien.hits > 0 ? findAlienPlace(sky, alien) : null));
  const newBursts: Burst[] = [];
  const newStars: Point[] = [];
  let { aliensZapped } = sky;

  const zaps = sky.zaps.filter((zap) => {
    if (zap.y < -outside || zap.x < -outside || zap.x > sky.width + outside) return false;
    const hit = aliens.findIndex((alien, index) => {
      const place = places[index];
      return alien.hits > 0 && place !== null && isHit(alien, place, zap);
    });
    const place = places[hit];
    if (!place) return true;

    const alien = { ...aliens[hit], hits: aliens[hit].hits - 1, hurtTime };
    aliens[hit] = alien;
    if (alien.hits > 0) return false;
    const { x, y, size } = place;
    newBursts.push({ x, y, size: size * 1.3, life: 1 });
    aliensZapped++;
    if (aliensZapped % sky.rules.aliensPerStar === 0) newStars.push({ x, y });
    return false;
  });

  return {
    ...sky,
    aliens,
    zaps,
    aliensZapped,
    bursts: [...sky.bursts, ...newBursts],
    stars: [...sky.stars, ...newStars],
  };
}

function isHit(alien: Alien, place: AlienPlace, zap: Zap): boolean {
  const { x, y, size } = place;
  // The Big Alien is wider than it is high.
  if (alien.color === 'big') {
    return Math.abs(zap.x - x) < size * 0.45 && Math.abs(zap.y - y) < size * 0.34;
  }
  return isNear(zap, place, size * 0.52);
}
