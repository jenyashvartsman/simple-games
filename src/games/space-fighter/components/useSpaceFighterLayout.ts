import { useGameLayout } from '@/shared/game-layout/useGameLayout';
import type { WindowShape } from '@/shared/theme/useWindowShape';

import { skyMeasures } from '../logic/sky.types';
import { findSkyWidth } from '../logic/findSkyWidth';

/** The Sky gets all the room below the top bar, as far as its measures allow. */
export function useSpaceFighterLayout(windowShape: WindowShape) {
  const layout = useGameLayout();
  const { isWide, isShort, contentWidth, heightBelowTopBar } = layout;
  const space = { width: Math.floor(contentWidth), height: Math.floor(heightBelowTopBar) };

  const skyWidth = findSkyWidth(windowShape, space);
  const { height: skyHeight } = skyMeasures[windowShape];
  /** Px per unit of the Sky. */
  const scale = Math.min(space.width / skyWidth, space.height / skyHeight);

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
  const roomForShip =
    space.height -
    padding * 2 -
    gap * 2 -
    clearedText.titleLine -
    clearedText.textLine -
    buttonsHeight;

  return {
    layout,
    space,
    sky: { units: skyWidth, scale, width: skyWidth * scale, height: skyHeight * scale },
    message: {
      top: windowShape === 'wide' ? '64%' : '65%',
      fontSize: isWide && !isShort ? 24 : 19,
      lineHeight: isWide && !isShort ? 31 : 25,
    },
    cleared: {
      ...clearedText,
      isInRow,
      padding,
      gap,
      shipHeight: Math.max(0, Math.min(isWide ? 230 : 210, space.height * 0.36, roomForShip)),
    },
  } as const;
}

export type SpaceFighterLayout = ReturnType<typeof useSpaceFighterLayout>;
