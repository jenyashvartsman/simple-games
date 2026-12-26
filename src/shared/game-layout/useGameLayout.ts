import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { gameLayout, layout } from '../theme/theme';
import { useWindowShape } from '../theme/useWindowShape';

/** Heights of one line of the title and of the text, and the space between them. */
export type MessageSizes = {
  titleLine: number;
  textLine: number;
  gap: number;
  /** True on the shortest phones, where a message has room for its title only. */
  isTitleOnly: boolean;
};

type GameLayoutOptions = {
  /**
   * Height of the tallest message, so that the play area stays still when the message changes.
   * Leave it out if the game measures its own parts.
   */
  findMessageHeight?: (sizes: MessageSizes) => number;
  /** For play areas that stretch to fill their room, such as a Board. Too much would look odd. */
  isStretched?: boolean;
};

const between = (min: number, size: number, max: number) => Math.min(max, Math.max(min, size));

/**
 * Sizes of the Game screen. The play area gets all the room that is left by the message and the
 * buttons: above and below it on tall windows, and in a panel beside it on wide ones.
 */
export function useGameLayout({
  findMessageHeight = () => 0,
  isStretched = false,
}: GameLayoutOptions = {}) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = useWindowShape() === 'wide';
  const { tall, wide, topBarHeight, spaceBelowTopBar, playAgainHeight } = gameLayout;
  const isShort = height < (isWide ? wide.shortHeight : tall.shortHeight);

  const widePadding = isShort ? 12 : between(16, width * 0.02, 28);
  const edges = isWide
    ? {
        paddingTop: Math.max(widePadding, insets.top),
        paddingBottom: Math.max(widePadding, insets.bottom),
        paddingLeft: Math.max(widePadding, insets.left),
        paddingRight: Math.max(widePadding, insets.right),
      }
    : {
        paddingTop: Math.max(isShort ? 10 : 16, insets.top + 4),
        paddingBottom: Math.max(isShort ? 8 : 12, insets.bottom),
        paddingLeft: insets.left + tall.sidePadding,
        paddingRight: insets.right + tall.sidePadding,
      };
  const contentWidth = width - edges.paddingLeft - edges.paddingRight;
  const contentHeight = height - edges.paddingTop - edges.paddingBottom;

  const titleSize = Math.round(
    isWide
      ? Math.min(between(36, width * 0.038, 54), height * 0.085)
      : Math.min(44, contentWidth * 0.1016, height * 0.05),
  );
  const textSize = Math.round(
    between(16, isWide ? height * 0.045 : titleSize * 0.553, layout.gameTextSize),
  );
  const message: MessageSizes = {
    titleLine: Math.round(titleSize * 1.05),
    textLine: Math.round(textSize * 1.35),
    gap: isWide && !isShort ? 14 : isShort ? 4 : 6,
    isTitleOnly: !isWide && height < tall.titleOnlyHeight,
  };

  const wideButton = height < 640 ? 64 : 80;
  const button = {
    /** The large buttons during play. */
    playing: isShort ? layout.minTouchTarget : isWide ? wideButton : 64,
    next: isShort ? layout.minTouchTarget : 68,
    labelSize: isShort ? 24 : 28,
  };

  const columnGap = between(16, width * 0.02, 28);
  const rowGap = isShort ? 8 : 10;
  const messageHeight = findMessageHeight(message);
  /** Next and the smaller button below it. */
  const buttonsHeight = button.next + playAgainHeight;

  const slimPanel = between(wide.minPanelWidth, width * 0.24, 330);
  const wideAreaWidth = isStretched
    ? Math.min(contentWidth - columnGap - wide.minPanelWidth, height * 1.28 - 60)
    : contentWidth - columnGap - slimPanel;
  const heightBelowTopBar = contentHeight - topBarHeight - spaceBelowTopBar;
  const tallAreaHeight = heightBelowTopBar - messageHeight - buttonsHeight - rowGap * 2;

  return {
    isWide,
    isShort,
    edges,
    contentWidth,
    contentHeight,
    /** Room for everything below a top bar that is above the play area. */
    heightBelowTopBar,
    /** The largest play area. A game may use less of it. */
    area: {
      width: Math.floor(isWide ? wideAreaWidth : contentWidth),
      height: Math.floor(
        isWide ? contentHeight : Math.min(contentWidth * tall.maxAreaRatio, tallAreaHeight),
      ),
    },
    panelWidth: Math.min(wide.maxPanelWidth, contentWidth - columnGap - wideAreaWidth),
    columnGap,
    rowGap,
    titleSize,
    textSize,
    message,
    messageHeight,
    button,
    buttonsHeight,
  };
}

export type GameLayoutSizes = ReturnType<typeof useGameLayout>;
