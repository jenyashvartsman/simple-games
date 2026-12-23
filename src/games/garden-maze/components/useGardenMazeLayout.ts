import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { layout } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

// Below this height, spacing shrinks to leave more room for the Maze.
const roomyMinHeight = 700;
const panelMinWidth = 280;

/** Sizes of the Game screen. The Maze always fits fully on screen, below the top bar. */
export function useGardenMazeLayout() {
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const isRoomy = window.height >= roomyMinHeight;

  const sidePadding = isWide ? fluidSize(16, 0.025, 32) : 16;
  const columnGap = fluidSize(24, 0.06, 88);
  const roomySpacing = isWide
    ? { top: 28, belowTopBar: 24, bottom: 40 }
    : { top: 20, belowTopBar: 36, bottom: 24 };
  const spacing = isRoomy ? roomySpacing : { top: 12, belowTopBar: 12, bottom: 12 };

  const contentWidth = Math.min(
    layout.gameMaxWidth,
    window.width - insets.left - insets.right - sidePadding * 2,
  );
  const heightBelowTopBar =
    window.height -
    insets.top -
    insets.bottom -
    spacing.top -
    layout.minTouchTarget -
    spacing.belowTopBar -
    spacing.bottom;
  const mazeWidth = isWide
    ? Math.min(
        layout.boardMaxWidth,
        window.height * layout.boardMaxHeightRatio,
        contentWidth - columnGap - panelMinWidth,
        heightBelowTopBar,
      )
    : Math.min(contentWidth, heightBelowTopBar);

  // The hedge around the Maze. A thick one would leave too little room on short screens.
  const frame =
    isWide && isRoomy
      ? { framePadding: 26, frameRadius: 44, groundRadius: 22 }
      : { framePadding: 16, frameRadius: 30, groundRadius: 16 };

  return {
    isWide,
    isRoomy,
    mazeWidth,
    columnGap,
    frame,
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
