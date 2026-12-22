import type { blockColors } from '@/shared/theme/theme';

export type BlockColor = (typeof blockColors)[number]['name'];

export type Block = {
  /** Stays with the Block when it moves, so the screen can follow it. */
  id: number;
  color: BlockColor;
};

export type Board = {
  /** Blocks along each side, from 3 to 10. */
  size: number;
  /** Row by row, starting at the top left. A Block's place in this list is its position. */
  blocks: readonly Block[];
};
