import type { Alien, Point, Sky } from './sky.types';

/** Makes the Sky wider or narrower, with everything in it in the same place. */
export function resizeSky(sky: Sky, width: number): Sky {
  if (width === sky.width) return sky;
  const growth = width / sky.width;
  const moveOver = <T extends Point>(points: readonly T[]) =>
    points.map((point) => ({ ...point, x: point.x * growth }));
  const aimOver = (alien: Alien): Alien =>
    alien.color === 'big' || !alien.dive
      ? alien
      : { ...alien, dive: { ...alien.dive, targetX: alien.dive.targetX * growth } };

  return {
    ...sky,
    width,
    shipX: sky.shipX * growth,
    shipTargetX: sky.shipTargetX * growth,
    aliens: sky.aliens.map(aimOver),
    zaps: moveOver(sky.zaps),
    goo: moveOver(sky.goo),
    stars: moveOver(sky.stars),
    bursts: moveOver(sky.bursts),
  };
}
