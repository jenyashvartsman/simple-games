import type { Alien, PickRandom, Sky } from './sky.types';

/** Goes on with every Dive, and now and then sends another Alien down to the Ship. */
export function moveAliens(sky: Sky, seconds: number, pickRandom: PickRandom): Sky {
  const { timeBetweenDives, diveTime } = sky.rules;
  const aliens = sky.aliens.map((alien) => moveAlien(alien, seconds, diveTime));
  const untilDive = sky.untilDive - seconds;
  if (timeBetweenDives === null || untilDive > 0) return { ...sky, aliens, untilDive };

  const nextDive = timeBetweenDives * (0.7 + pickRandom() * 0.6);
  const inPlace = aliens.filter((alien) => alien.hits > 0 && alien.color !== 'big' && !alien.dive);
  const diver = inPlace[Math.floor(pickRandom() * inPlace.length)];
  return {
    ...sky,
    untilDive: nextDive,
    aliens: aliens.map((alien) =>
      alien === diver && alien.color !== 'big'
        ? { ...alien, dive: { time: 0.001, targetX: sky.shipX } }
        : alien,
    ),
  };
}

function moveAlien(alien: Alien, seconds: number, diveTime: number): Alien {
  if (alien.hits <= 0) return alien;
  const hurtTime = Math.max(0, alien.hurtTime - seconds);
  if (alien.color === 'big' || !alien.dive) {
    return hurtTime === alien.hurtTime ? alien : { ...alien, hurtTime };
  }
  const time = alien.dive.time + seconds;
  return { ...alien, hurtTime, dive: time >= diveTime ? null : { ...alien.dive, time } };
}
