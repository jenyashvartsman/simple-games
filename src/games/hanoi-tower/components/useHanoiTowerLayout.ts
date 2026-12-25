import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { layout } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

/** Below these heights, spacing and texts shrink to leave more room for the Stand. */
const roomyMinHeight = { stacked: 780, sideBySide: 700 };
/** Below this height, a landscape phone shows the Stand and the panel side by side. */
const stackedMinHeight = 480;
/** Wide enough for "Next: Medium" in one line. */
const panelMinWidth = { phone: 290, wide: 320 };
const panelMaxWidth = 500;

/** Width of the Stand divided by its height. */
const standRatio = 6 / 5;
const spaceBelowStand = 14;
/** Heights of the two buttons below the result. */
const movedButtonsHeight = 76 + 48;

/** Sizes of the Game screen. The Stand and everything beside or below it fit without scrolling. */
export function useHanoiTowerLayout() {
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

  const wideGap = isRoomy ? 22 : 12;
  const phoneGap = isRoomy ? 16 : 8;
  const panelGap = isWide ? wideGap : phoneGap;
  const titleGap = isRoomy ? 10 : 6;
  const phoneTextSize = isRoomy ? 19 : 17;
  const resultTextSize = isWide ? 22 : phoneTextSize;

  const sideBySideStand = Math.min(
    // Slightly more than half, as in the mockup.
    (contentWidth - columnGap) / 2 + 20,
    contentWidth - columnGap - panelMinWidth[isWide ? 'wide' : 'phone'],
    contentHeight * standRatio,
  );
  const panelWidth = isSideBySide
    ? Math.min(panelMaxWidth, contentWidth - columnGap - sideBySideStand)
    : contentWidth;
  const titleSize = isWide ? fluidSize(40, 0.046, 60) : Math.min(36, panelWidth * 0.1);

  // The Stand keeps its size when the Tower is moved, so it leaves room for a result in two lines.
  const movedPanelHeight =
    titleSize * 1.05 + titleGap + resultTextSize * 1.4 * 2 + movedButtonsHeight + panelGap * 2;
  const stackedStand = Math.min(
    contentWidth,
    (contentHeight - spaceBelowStand - movedPanelHeight) * standRatio,
  );
  const standWidth = Math.floor(isSideBySide ? sideBySideStand : stackedStand);

  return {
    isWide,
    isSideBySide,
    isRoomy,
    stand: {
      width: standWidth,
      height: Math.floor(standWidth / standRatio),
      cornerRadius: isWide && isRoomy ? 44 : 30,
      ringEdge: isWide ? 6 : 4,
    },
    columnGap,
    spaceBelowStand,
    panelWidth,
    panelGap,
    titleGap,
    titleSize,
    resultTextSize,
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

export type HanoiTowerLayout = ReturnType<typeof useHanoiTowerLayout>;
