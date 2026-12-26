import { useMemo } from 'react';

import { useGameLayout, type MessageSizes } from '@/shared/game-layout/useGameLayout';

/** Two lines each, but a message has room for its title only on the shortest phones. */
const findMessageHeight = ({ titleLine, textLine, gap, isTitleOnly }: MessageSizes) =>
  titleLine * 2 + (isTitleOnly ? 0 : gap + textLine * 2);

/** Wider Boards would stretch the Blocks too much. */
const findMaxWideWidth = (windowHeight: number) => windowHeight * 1.28 - 60;

/** Read from the mockup, which has a Board of every size. */
function findShapes(boardSize: number, isWide: boolean) {
  const isLarge = boardSize <= 5;
  if (isWide) {
    return isLarge
      ? { padding: 8, borderRadius: 38, gap: 6, cornerRadius: 30, edge: 10 }
      : { padding: 8, borderRadius: 26, gap: 4, cornerRadius: 18, edge: 6 };
  }
  if (boardSize <= 4) return { padding: 5, borderRadius: 32, gap: 6, cornerRadius: 24, edge: 8 };
  if (isLarge) return { padding: 5, borderRadius: 22, gap: 6, cornerRadius: 14, edge: 8 };
  return boardSize <= 7
    ? { padding: 5, borderRadius: 22, gap: 2, cornerRadius: 14, edge: 5 }
    : { padding: 5, borderRadius: 18, gap: 2, cornerRadius: 10, edge: 5 };
}

/** Sizes of the Game screen. The Board fills the play area, so its Blocks are not square. */
export function useBlockSwapLayout(boardSize: number) {
  const layout = useGameLayout({ findMessageHeight, findMaxWideWidth });
  const { width, height } = layout.area;
  const { padding, borderRadius, gap, cornerRadius, edge } = findShapes(boardSize, layout.isWide);
  const cellWidth = (width - padding * 2) / boardSize;
  const cellHeight = (height - padding * 2) / boardSize;
  const shortSide = Math.min(cellWidth, cellHeight) - gap * 2;

  // The Blocks are drawn again only when these change.
  const cell = useMemo(() => ({ width: cellWidth, height: cellHeight }), [cellWidth, cellHeight]);
  const block = useMemo(
    () => ({
      gap,
      // On small screens, Blocks keep their shape and their faces.
      cornerRadius: Math.min(cornerRadius, shortSide * 0.32),
      edge: Math.min(edge, Math.max(3, shortSide * 0.12)),
      facePadding: boardSize <= 5 ? shortSide * 0.02 : 1,
    }),
    [boardSize, gap, cornerRadius, edge, shortSide],
  );

  return { layout, boardLayout: { width, height, padding, borderRadius, cell, block } };
}

export type BoardLayout = ReturnType<typeof useBlockSwapLayout>['boardLayout'];
export type Cell = BoardLayout['cell'];
export type BlockShape = BoardLayout['block'];
