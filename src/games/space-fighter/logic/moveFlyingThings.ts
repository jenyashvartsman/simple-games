import { skyMeasures, type Sky } from './sky.types';

/** In heights of the Sky per second. */
const zapSpeed = 0.8;
const starSpeed = 0.17;

/** Zaps go up, and Goo and Stars fall. Bursts fade. */
export function moveFlyingThings(sky: Sky, seconds: number): Sky {
  const { height } = skyMeasures[sky.windowShape];
  const hop = height * zapSpeed * seconds;
  return {
    ...sky,
    zaps: sky.zaps.map(({ x, y, angle }) => ({
      x: x + Math.sin(angle) * hop,
      y: y - Math.cos(angle) * hop,
      angle,
    })),
    goo: sky.goo.map(({ x, y }) => ({ x, y: y + sky.rules.gooSpeed * seconds })),
    stars: sky.stars.map(({ x, y }) => ({ x, y: y + height * starSpeed * seconds })),
    bursts: sky.bursts
      .map((burst) => ({ ...burst, life: burst.life - seconds * 2.6 }))
      .filter(({ life }) => life > 0),
  };
}
