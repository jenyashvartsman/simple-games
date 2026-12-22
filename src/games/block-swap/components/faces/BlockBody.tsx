import { Rect } from 'react-native-svg';

import { blockColors } from '@/shared/theme/theme';

import type { BlockColor } from '../../logic/board.types';

/** The colored block with its darker bottom edge, in a 100×100 frame. */
export function BlockBody({ color }: { color: BlockColor }) {
  const blockColor = blockColors.find(({ name }) => name === color);

  return (
    <>
      <Rect x={2} y={6} width={96} height={92} rx={22} fill={blockColor?.edge} />
      <Rect x={2} y={2} width={96} height={88} rx={22} fill={blockColor?.face} />
    </>
  );
}
