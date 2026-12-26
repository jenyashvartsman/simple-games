import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { Wave, WavePlan } from '../waves/wave.types';
import { findSkyWidth } from './findSkyWidth';
import {
  alienColors,
  fullLife,
  type Alien,
  type Sky,
  type SkyRules,
  type SmallAlien,
} from './sky.types';

/** Every Alien of a Wave in its place, and the Ship waiting in the middle. */
export function buildSky(wave: Wave, windowShape: WindowShape, rules: SkyRules): Sky {
  const width = findSkyWidth(windowShape, { width: 1, height: 1 });
  const aliens: Alien[] = placeAliens(wave[windowShape]);
  if (wave.hasBigAlien) {
    const allHits = rules.bigAlienHits;
    aliens.push({ color: 'big', hits: allHits, allHits, hurtTime: 0 });
  }
  return {
    windowShape,
    width,
    rules,
    isStarted: false,
    time: 0,
    aliens,
    shipX: width / 2,
    shipTargetX: width / 2,
    shipTilt: 0,
    zaps: [],
    goo: [],
    stars: [],
    bursts: [],
    untilZap: 0,
    untilDive: 1.5,
    untilGoo: 1,
    starPowerLeft: 0,
    dizzyLeft: 0,
    safeLeft: 0,
    bumps: 0,
    lifeLeft: fullLife,
    aliensZapped: 0,
  };
}

function placeAliens(plan: WavePlan): SmallAlien[] {
  return plan.flatMap((places, row) =>
    [...places].flatMap((place, column) => {
      if (place === '.') return [];
      const withHelmet = 'abcde'.indexOf(place);
      const color = alienColors[withHelmet >= 0 ? withHelmet : Number(place) - 1];
      const hits = withHelmet >= 0 ? 2 : 1;
      return { color, column, columns: places.length, row, hits, hurtTime: 0, dive: null };
    }),
  );
}
