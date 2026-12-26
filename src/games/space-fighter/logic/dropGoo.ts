import { findAlienPlace } from './findAlienPlace';
import { findAliensLeft } from './findAliensLeft';
import { skyMeasures, type PickRandom, type Point, type Sky } from './sky.types';

/** For the Big Alien at Easy, where no other Alien drops Goo. */
const calmTimeBetweenGoo = 2.4;

/** An Alien this far down is too close to the Ship to drop Goo. */
const lowestDrop = 0.6;

/** Now and then Goo falls from an Alien, or from the Big Alien as long as it is there. */
export function dropGoo(sky: Sky, seconds: number, pickRandom: PickRandom): Sky {
  const untilGoo = sky.untilGoo - seconds;
  if (untilGoo > 0) return { ...sky, untilGoo };
  const { timeBetweenGoo } = sky.rules;
  const nextGoo = (timeBetweenGoo ?? calmTimeBetweenGoo) * (0.7 + pickRandom() * 0.6);
  return { ...sky, untilGoo: nextGoo, goo: [...sky.goo, ...findNewGoo(sky, pickRandom)] };
}

function findNewGoo(sky: Sky, pickRandom: PickRandom): Point[] {
  const isCalm = sky.rules.timeBetweenGoo === null;
  const aliens = findAliensLeft(sky);
  const bigAlien = aliens.find(({ color }) => color === 'big');
  if (bigAlien) {
    const { x, y, size } = findAlienPlace(sky, bigAlien);
    const sides = isCalm ? [0] : [-0.3, 0.3];
    return sides.map((side) => ({ x: x + size * side, y: y + size * 0.4 }));
  }
  if (isCalm || aliens.length === 0) return [];
  const { x, y } = findAlienPlace(sky, aliens[Math.floor(pickRandom() * aliens.length)]);
  const lowest = skyMeasures[sky.windowShape].shipY * lowestDrop;
  return y > 0 && y < lowest ? [{ x, y }] : [];
}
