import { skyMeasures, type Sky } from './sky.types';

const oneZap = [0];
/** With Star Power. */
const threeZaps = [-0.2, 0, 0.2];

/** The Ship zaps by itself, unless it is dizzy. */
export function zapUp(sky: Sky, seconds: number): Sky {
  const untilZap = sky.untilZap - seconds;
  if (untilZap > 0 || sky.dizzyLeft > 0) return { ...sky, untilZap };
  const { shipY, shipSize } = skyMeasures[sky.windowShape];
  const angles = sky.starPowerLeft > 0 ? threeZaps : oneZap;
  const newZaps = angles.map((angle) => ({ x: sky.shipX, y: shipY - shipSize * 0.6, angle }));
  return { ...sky, untilZap: sky.rules.timeBetweenZaps, zaps: [...sky.zaps, ...newZaps] };
}
