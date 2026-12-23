import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { layout } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

/** Below these heights, spacing and texts shrink to leave more room for the Sheet. */
const roomyMinHeight = { stacked: 780, sideBySide: 700 };
/** Below this height, a landscape phone shows the Sheet and the panel side by side. */
const stackedMinHeight = 480;
/** Wide enough for "Next: Medium" in one line. */
const panelMinWidth = { phone: 290, wide: 320 };

const spaceBelowSheet = 14;
/** Heights of the two buttons below the Stars and the title of a finished Picture. */
const finishedButtonsHeight = 76 + 48;

/** Sizes of the Game screen. The Sheet and everything beside or below it fit without scrolling. */
export function useFinishThePictureLayout() {
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();

  const isSideBySide = isWide || (window.height < stackedMinHeight && window.width > window.height);
  const isRoomy = window.height >= roomyMinHeight[isSideBySide ? 'sideBySide' : 'stacked'];

  const sidePadding = isWide ? fluidSize(16, 0.025, 32) : 16;
  const columnGap = isWide ? fluidSize(24, 0.06, 88) : 16;
  const roomySpacing = isWide
    ? { top: 28, belowTopBar: 24, bottom: 40 }
    : { top: 20, belowTopBar: 24, bottom: 24 };
  const spacing = isRoomy ? roomySpacing : { top: 12, belowTopBar: 12, bottom: 12 };

  const contentWidth = Math.min(
    layout.gameMaxWidth,
    window.width - insets.left - insets.right - sidePadding * 2,
  );
  const contentHeight =
    window.height -
    insets.top -
    insets.bottom -
    spacing.top -
    layout.minTouchTarget -
    spacing.belowTopBar -
    spacing.bottom;

  const wideStar = isRoomy ? 72 : 56;
  const phoneStar = isRoomy ? 56 : 36;
  const starSize = isWide ? wideStar : phoneStar;
  const wideGap = isRoomy ? 22 : 12;
  const phoneGap = isRoomy ? 16 : 8;
  const panelGap = isWide ? wideGap : phoneGap;

  const sideBySideSheet = Math.min(
    layout.boardMaxWidth,
    window.height * layout.boardMaxHeightRatio,
    contentWidth - columnGap - panelMinWidth[isWide ? 'wide' : 'phone'],
    contentHeight,
  );
  const panelWidth = isSideBySide ? contentWidth - columnGap - sideBySideSheet : contentWidth;
  // On phones "Draw the other half" stays in one line.
  const titleSize = isWide ? fluidSize(40, 0.046, 60) : Math.min(36, panelWidth * 0.098);

  // The Sheet keeps its size when the Picture is finished, so it leaves room for the result.
  const finishedPanelHeight = starSize + titleSize * 1.05 + finishedButtonsHeight + panelGap * 3;
  const stackedSheet = Math.min(
    contentWidth,
    contentHeight - spaceBelowSheet - finishedPanelHeight,
  );

  return {
    isWide,
    isSideBySide,
    isRoomy,
    sheet: {
      width: Math.floor(isSideBySide ? sideBySideSheet : stackedSheet),
      cornerRadius: isWide && isRoomy ? 44 : 30,
    },
    columnGap,
    spaceBelowSheet,
    titleSize,
    starSize,
    panelGap,
    topBarPadding: {
      paddingTop: insets.top + spacing.top,
      paddingLeft: insets.left + sidePadding,
      paddingRight: insets.right + sidePadding,
    },
    contentPadding: {
      paddingTop: spacing.belowTopBar,
      paddingBottom: insets.bottom + spacing.bottom,
      paddingLeft: insets.left + sidePadding,
      paddingRight: insets.right + sidePadding,
    },
  };
}

export type FinishThePictureLayout = ReturnType<typeof useFinishThePictureLayout>;
