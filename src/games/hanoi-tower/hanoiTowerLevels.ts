import type { Level } from '../game.types';
import { hanoiTowerText } from './hanoiTowerText';

export type HanoiTowerLevel = Level & {
  /** How many Rings the Tower has. */
  ringCount: number;
};

const towerLevel = (id: keyof typeof hanoiTowerText.levels, ringCount: number): HanoiTowerLevel => {
  const { name, rings: detail } = hanoiTowerText.levels[id];
  return { id, name, detail, ringCount };
};

export const hanoiTowerLevels: readonly [HanoiTowerLevel, ...HanoiTowerLevel[]] = [
  towerLevel('easy', 3),
  towerLevel('medium', 4),
  towerLevel('hard', 5),
];

/** The app shell passes plain Levels around, so this looks up the size of their Tower. */
export function findRingCount(level: Level): number {
  const { ringCount } = hanoiTowerLevels.find(({ id }) => id === level.id) ?? hanoiTowerLevels[0];
  return ringCount;
}
