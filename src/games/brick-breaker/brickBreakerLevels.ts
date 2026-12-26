import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { Level } from '../game.types';
import { brickBreakerText } from './brickBreakerText';
import type { BoardRules } from './logic/board.types';
import type { BrickShape } from './shapes/brickShape.types';
import { easyShapes } from './shapes/easyShapes';
import { hardShapes } from './shapes/hardShapes';
import { mediumShapes } from './shapes/mediumShapes';

export type BrickBreakerLevel = Level & {
  /** A Play Session picks some of them. */
  shapes: readonly BrickShape[];
  /** In units of the Board, which has other measures on wide windows. */
  rules: Readonly<Record<WindowShape, BoardRules>>;
};

const ballLevel = (
  id: keyof typeof brickBreakerText.levels,
  shapes: readonly BrickShape[],
  rules: BrickBreakerLevel['rules'],
): BrickBreakerLevel => {
  const { name, ball: detail } = brickBreakerText.levels[id];
  return { id, name, detail, shapes, rules };
};

export const brickBreakerLevels: readonly [BrickBreakerLevel, ...BrickBreakerLevel[]] = [
  ballLevel('easy', easyShapes, {
    tall: { paddleWidth: 32, ballSpeed: 78 },
    wide: { paddleWidth: 48, ballSpeed: 72 },
  }),
  ballLevel('medium', mediumShapes, {
    tall: { paddleWidth: 27, ballSpeed: 98 },
    wide: { paddleWidth: 40, ballSpeed: 92 },
  }),
  ballLevel('hard', hardShapes, {
    tall: { paddleWidth: 22, ballSpeed: 116 },
    wide: { paddleWidth: 33, ballSpeed: 110 },
  }),
];

/** The app shell passes plain Levels around, so this looks up their Shapes and rules. */
export function findBrickBreakerLevel(level: Level): BrickBreakerLevel {
  return brickBreakerLevels.find(({ id }) => id === level.id) ?? brickBreakerLevels[0];
}
