import { skyMeasures, type Alien, type Point, type Sky, type SmallAlien } from './sky.types';

const spaceBesideWave = 8;

/** The part of a Dive in which the Alien leaves the Sky. Then it comes back from the top. */
const swoopShare = 0.8;

export type AlienPlace = Point & { size: number };

/** Where an Alien is now, and how big. The whole Wave sways from side to side. */
export function findAlienPlace(sky: Sky, alien: Alien): AlienPlace {
  const { width, time, rules } = sky;
  const sway = Math.sin(time * 0.9) * 4;
  if (alien.color === 'big') {
    return {
      x: width / 2 + sway * 2,
      y: rules.bigAlienY + Math.sin(time * 1.7) * 2,
      size: Math.min(rules.bigAlienSize, width * 0.5),
    };
  }

  const columnWidth = (width - spaceBesideWave * 2) / alien.columns;
  const size = Math.min(rules.alienSize, columnWidth * 0.94);
  const columnX = spaceBesideWave + (alien.column + 0.5) * columnWidth;
  const rowY = rules.firstRowY + alien.row * rules.rowDistance;
  const bob = Math.sin(time * 2 + alien.column * 0.8) * 0.8;
  if (alien.dive) return findDivePlace(sky, alien.dive, { columnX, rowY, sway, bob, size });
  return { x: columnX + sway, y: rowY + bob, size };
}

type WavePlace = { columnX: number; rowY: number; sway: number; bob: number; size: number };

function findDivePlace(
  { windowShape, width, rules }: Sky,
  dive: NonNullable<SmallAlien['dive']>,
  { columnX, rowY, sway, bob, size }: WavePlace,
): AlienPlace {
  const progress = dive.time / rules.diveTime;
  if (progress >= swoopShare) {
    const back = (progress - swoopShare) / (1 - swoopShare);
    return { x: columnX + sway, y: -size + (rowY + bob + size) * back, size };
  }
  const swoop = progress / swoopShare;
  const eased = swoop * swoop * (3 - 2 * swoop);
  const wiggle = Math.sin(swoop * 9) * 7 * (1 - swoop);
  const x = columnX + sway + (dive.targetX - columnX) * eased + wiggle;
  const bottom = skyMeasures[windowShape].height + size;
  return {
    x: Math.max(size / 2, Math.min(width - size / 2, x)),
    y: rowY + (bottom - rowY) * (swoop * 0.55 + swoop * swoop * 0.45),
    size,
  };
}
