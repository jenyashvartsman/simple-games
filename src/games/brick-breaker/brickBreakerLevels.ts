import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { Level } from '../game.types';
import { easyBoards } from './boards/easyBoards';
import { hardBoards } from './boards/hardBoards';
import type { LevelBoards } from './boards/levelBoards.types';
import { mediumBoards } from './boards/mediumBoards';
import { brickBreakerText } from './brickBreakerText';
import type { BoardRules } from './logic/board.types';

export type BrickBreakerLevel = Level & {
  boards: LevelBoards;
  /** In units of the Board, which has other measures on wide windows. */
  rules: Readonly<Record<WindowShape, BoardRules>>;
};

const ballLevel = (
  id: keyof typeof brickBreakerText.levels,
  boards: LevelBoards,
  rules: BrickBreakerLevel['rules'],
): BrickBreakerLevel => {
  const { name, ball: detail } = brickBreakerText.levels[id];
  return { id, name, detail, boards, rules };
};

export const brickBreakerLevels: readonly [BrickBreakerLevel, ...BrickBreakerLevel[]] = [
  ballLevel('easy', easyBoards, {
    tall: { paddleWidth: 32, ballSpeed: 78 },
    wide: { paddleWidth: 48, ballSpeed: 72 },
  }),
  ballLevel('medium', mediumBoards, {
    tall: { paddleWidth: 27, ballSpeed: 98 },
    wide: { paddleWidth: 40, ballSpeed: 92 },
  }),
  ballLevel('hard', hardBoards, {
    tall: { paddleWidth: 22, ballSpeed: 116 },
    wide: { paddleWidth: 33, ballSpeed: 110 },
  }),
];

/** The app shell passes plain Levels around, so this looks up their Boards and rules. */
export function findBrickBreakerLevel(level: Level): BrickBreakerLevel {
  return brickBreakerLevels.find(({ id }) => id === level.id) ?? brickBreakerLevels[0];
}
