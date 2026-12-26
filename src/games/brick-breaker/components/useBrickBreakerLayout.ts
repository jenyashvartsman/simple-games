import { useGameLayout } from '@/shared/game-layout/useGameLayout';
import type { WindowShape } from '@/shared/theme/useWindowShape';

import { boardMeasures } from '../logic/board.types';
import { findBoardWidth } from '../logic/findBoardWidth';

/** The Board gets all the room below the top bar, as far as its measures allow. */
export function useBrickBreakerLayout(windowShape: WindowShape) {
  const layout = useGameLayout();
  const { isWide, isShort, contentWidth, heightBelowTopBar } = layout;
  const space = { width: Math.floor(contentWidth), height: Math.floor(heightBelowTopBar) };

  const boardWidth = findBoardWidth(windowShape, space);
  const { height: boardHeight } = boardMeasures[windowShape];
  /** Px per unit of the Board. */
  const scale = Math.min(space.width / boardWidth, space.height / boardHeight);

  const titleSize = isShort ? 34 : isWide ? 60 : 44;
  const textSize = isShort ? 17 : isWide ? 22 : 19;
  const clearedText = {
    titleSize,
    titleLine: Math.round(titleSize * 1.05),
    textSize,
    textLine: Math.round(textSize * 1.4),
  };
  // On a short wide window the buttons are next to each other.
  const isInRow = isWide && isShort;
  const buttonsHeight = isInRow ? layout.button.playing : layout.buttonsHeight;
  const padding = isShort ? 8 : 16;
  const gap = isShort ? 8 : 24;
  const roomForBall =
    space.height -
    padding * 2 -
    gap * 2 -
    clearedText.titleLine -
    clearedText.textLine -
    buttonsHeight;

  return {
    layout,
    space,
    board: { units: boardWidth, scale, width: boardWidth * scale, height: boardHeight * scale },
    message: {
      top: windowShape === 'wide' ? '73%' : '71%',
      fontSize: isWide && !isShort ? 24 : 19,
      lineHeight: isWide && !isShort ? 31 : 25,
    },
    cleared: {
      ...clearedText,
      isInRow,
      padding,
      gap,
      ballSize: Math.max(0, Math.min(isWide ? 190 : 170, space.height * 0.32, roomForBall)),
    },
  } as const;
}

export type BrickBreakerLayout = ReturnType<typeof useBrickBreakerLayout>;
