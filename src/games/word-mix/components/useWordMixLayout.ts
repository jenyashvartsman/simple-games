import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { layout } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

/** Largest tile, and the size of its Letter, from this many Letters up. */
const largestTiles = [
  { letters: 7, phone: { tile: 46, letter: 32 }, wide: { tile: 96, letter: 56 } },
  { letters: 5, phone: { tile: 64, letter: 42 }, wide: { tile: 116, letter: 70 } },
  { letters: 0, phone: { tile: 104, letter: 66 }, wide: { tile: 140, letter: 88 } },
];

/** Below this width, the longest message needs two lines. */
const oneLineMinWidth = 345;

/** Sizes of the Game screen. Both rows of Letters, the message and Hint fit below the top bar. */
export function useWordMixLayout(wordLength: number) {
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const isRoomy = window.height >= 700;

  const sidePadding = isWide ? fluidSize(16, 0.025, 32) : 16;
  const roomySpacing = isWide
    ? { top: 28, belowTopBar: 24, bottom: 40 }
    : { top: 20, belowTopBar: 24, bottom: 24 };
  const spacing = isRoomy ? roomySpacing : { top: 12, belowTopBar: 12, bottom: 12 };

  // Gaps shrink on short screens, to leave room for the Letters.
  const wordGap = Math.min(isWide ? 56 : 48, window.height * (isWide ? 0.07 : 0.057));
  const panelGap = Math.min(isWide ? 40 : 36, window.height * (isWide ? 0.05 : 0.043));
  const tileGap = isWide ? 12 : 6;

  const contentWidth = window.width - insets.left - insets.right - sidePadding * 2;
  const messageSize = isWide ? 22 : 19;
  const messageLineHeight = Math.round(messageSize * 1.4);
  // Always as tall as the longest message, so the Letters stay still when it changes.
  const messageHeight = messageLineHeight * (contentWidth < oneLineMinWidth ? 2 : 1);

  const heightForTiles =
    window.height -
    insets.top -
    insets.bottom -
    spacing.top -
    layout.minTouchTarget -
    spacing.belowTopBar -
    spacing.bottom -
    wordGap -
    panelGap * 2 -
    messageHeight -
    layout.minTouchTarget;

  const { phone, wide } =
    largestTiles.find(({ letters }) => wordLength >= letters) ?? largestTiles[0];
  const largest = isWide ? wide : phone;
  const tileWidth = Math.floor(
    Math.min(
      largest.tile,
      (contentWidth - tileGap * (wordLength - 1)) / wordLength,
      heightForTiles / 2,
    ),
  );

  return {
    isRoomy,
    wordGap,
    panelGap,
    tile: {
      tileWidth,
      tileGap,
      letterSize: (largest.letter / largest.tile) * tileWidth,
    },
    message: { fontSize: messageSize, lineHeight: messageLineHeight, minHeight: messageHeight },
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

export type TileLayout = ReturnType<typeof useWordMixLayout>['tile'];
export type MessageLayout = ReturnType<typeof useWordMixLayout>['message'];
