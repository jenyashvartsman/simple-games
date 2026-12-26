import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { BoardPlan } from '../logic/board.types';

/** The Boards of a level in play order. Tall and wide windows have the same number of them. */
export type LevelBoards = Readonly<Record<WindowShape, readonly BoardPlan[]>>;
