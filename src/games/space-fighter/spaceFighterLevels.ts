import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { Level } from '../game.types';
import type { SkyRules } from './logic/sky.types';
import { spaceFighterText } from './spaceFighterText';
import { easyWaves } from './waves/easyWaves';
import { hardWaves } from './waves/hardWaves';
import { mediumWaves } from './waves/mediumWaves';
import type { Wave } from './waves/wave.types';

export type SpaceFighterLevel = Level & {
  /** A Play Session picks some of them. */
  waves: readonly Wave[];
  /** In units of the Sky, which has other measures on wide windows. */
  rules: Readonly<Record<WindowShape, SkyRules>>;
};

type RulesByWindow = Pick<
  SkyRules,
  | 'alienSize'
  | 'rowDistance'
  | 'firstRowY'
  | 'gooSpeed'
  | 'timeBetweenGoo'
  | 'timeBetweenDives'
  | 'aliensPerStar'
  | 'bigAlienSize'
  | 'bigAlienY'
>;

const gooLevel = (
  id: keyof typeof spaceFighterText.levels,
  waves: readonly Wave[],
  rules: Omit<SkyRules, keyof RulesByWindow>,
  tall: RulesByWindow,
  wide: RulesByWindow,
): SpaceFighterLevel => {
  const { name, goo: detail } = spaceFighterText.levels[id];
  return {
    id,
    name,
    detail,
    waves,
    rules: { tall: { ...rules, ...tall }, wide: { ...rules, ...wide } },
  };
};

export const spaceFighterLevels: readonly [SpaceFighterLevel, ...SpaceFighterLevel[]] = [
  gooLevel(
    'easy',
    easyWaves,
    { timeBetweenZaps: 0.55, diveTime: 4, bigAlienHits: 14 },
    {
      alienSize: 15,
      rowDistance: 19,
      firstRowY: 16,
      gooSpeed: 44,
      timeBetweenGoo: null,
      timeBetweenDives: null,
      aliensPerStar: 7,
      bigAlienSize: 42,
      bigAlienY: 34,
    },
    {
      alienSize: 16,
      rowDistance: 18,
      firstRowY: 14,
      gooSpeed: 30,
      timeBetweenGoo: null,
      timeBetweenDives: null,
      aliensPerStar: 10,
      bigAlienSize: 38,
      bigAlienY: 26,
    },
  ),
  gooLevel(
    'medium',
    mediumWaves,
    { timeBetweenZaps: 0.44, diveTime: 4.2, bigAlienHits: 28 },
    {
      alienSize: 12.5,
      rowDistance: 14.5,
      firstRowY: 12,
      gooSpeed: 58,
      timeBetweenGoo: 2.2,
      timeBetweenDives: 3.6,
      aliensPerStar: 14,
      bigAlienSize: 44,
      bigAlienY: 30,
    },
    {
      alienSize: 12.5,
      rowDistance: 13.6,
      firstRowY: 10,
      gooSpeed: 40,
      timeBetweenGoo: 2.2,
      timeBetweenDives: 3.6,
      aliensPerStar: 14,
      bigAlienSize: 40,
      bigAlienY: 25,
    },
  ),
  gooLevel(
    'hard',
    hardWaves,
    { timeBetweenZaps: 0.38, diveTime: 3.7, bigAlienHits: 40 },
    {
      alienSize: 10,
      rowDistance: 11.6,
      firstRowY: 10,
      gooSpeed: 72,
      timeBetweenGoo: 1.3,
      timeBetweenDives: 2.1,
      aliensPerStar: 20,
      bigAlienSize: 46,
      bigAlienY: 30,
    },
    {
      alienSize: 10.6,
      rowDistance: 11.6,
      firstRowY: 9,
      gooSpeed: 50,
      timeBetweenGoo: 1,
      timeBetweenDives: 1.7,
      aliensPerStar: 20,
      bigAlienSize: 42,
      bigAlienY: 25,
    },
  ),
];

/** The app shell passes plain Levels around, so this looks up their Waves and rules. */
export function findSpaceFighterLevel(level: Level): SpaceFighterLevel {
  return spaceFighterLevels.find(({ id }) => id === level.id) ?? spaceFighterLevels[0];
}
