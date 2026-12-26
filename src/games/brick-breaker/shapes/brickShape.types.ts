import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { BoardPlan } from '../logic/board.types';

/** A picture made of Bricks. It is drawn once for tall and once for wide windows. */
export type BrickShape = {
  id: string;
  plans: Readonly<Record<WindowShape, BoardPlan>>;
};
