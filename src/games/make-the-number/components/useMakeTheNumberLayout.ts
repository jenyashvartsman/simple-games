import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { layout } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import type { PuzzleRules } from '../logic/puzzle.types';

/** Largest sizes. They shrink to fit narrow and short screens. */
const phoneSizes = {
  target: { text: 104, height: 92 },
  answer: { tile: 78, sign: 44, gap: 8, rowGap: 12, numbersPerRow: 3 },
  tileGap: 11,
  signGap: 18,
  makeText: 21,
  messageText: 18,
};
const wideSizes = {
  target: { text: 120, height: 104 },
  answer: { tile: 112, sign: 60, gap: 18, rowGap: 16, numbersPerRow: 5 },
  tileGap: 16,
  signGap: 20,
  makeText: 24,
  messageText: 21,
};

const signSize = 64;
/** Below this width, the longest message needs two lines. */
const oneLineMinWidth = 345;
/** Below this height, a landscape window shows the Answer and the Numbers side by side. */
const stackedMinHeight = 480;

/** When there is no room for the largest sizes, Hint moves next to the Signs. */
const compact = { gap: 16, innerGap: 12, signGap: 10, hintWidth: 82 };
const roomy = { gap: 30, innerGap: 22 };
/** Below this share of the largest sizes, the compact layout is used. */
const roomyMinScale = 0.9;

const spaceBetweenSides = 24;

const lineHeightOf = (fontSize: number) => Math.round(fontSize * 1.4);

/** Sizes of the Game screen. Everything the child needs fits below the top bar. */
export function useMakeTheNumberLayout({ signs, numbersShown, numbersUsed }: PuzzleRules) {
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();

  const isSideBySide = window.height < stackedMinHeight && window.width > window.height;
  const isTall = window.height >= 700;
  const sizes = isWide && !isSideBySide ? wideSizes : phoneSizes;
  const { answer } = sizes;

  const sidePadding = isWide ? fluidSize(16, 0.025, 32) : 16;
  const tallSpacing = isWide
    ? { top: 28, belowTopBar: 12, bottom: 32 }
    : { top: 20, belowTopBar: 20, bottom: 24 };
  const spacing = isTall ? tallSpacing : { top: 12, belowTopBar: 12, bottom: 12 };
  const contentWidth = window.width - insets.left - insets.right - sidePadding * 2;
  const contentHeight =
    window.height -
    insets.top -
    insets.bottom -
    spacing.top -
    layout.minTouchTarget -
    spacing.belowTopBar -
    spacing.bottom;
  const sideWidth = isSideBySide ? (contentWidth - spaceBetweenSides) / 2 : contentWidth;

  // Six Numbers are two rows of three on phones.
  const tilesPerRow = sizes === phoneSizes && numbersShown > 5 ? 3 : numbersShown;
  const tileRows = Math.ceil(numbersShown / tilesPerRow);
  const phoneTile = numbersShown === 4 ? 76 : 64;
  const largestTile = sizes === wideSizes ? 96 : phoneTile;
  const answerRows = Math.ceil(numbersUsed / answer.numbersPerRow);
  const numbersInRow = Math.min(numbersUsed, answer.numbersPerRow);

  const makeHeight = lineHeightOf(sizes.makeText) + 2;
  const messageLineHeight = lineHeightOf(sizes.messageText);
  // Always as tall as the longest message, so nothing jumps when it changes.
  const messageHeight = messageLineHeight * (sideWidth < oneLineMinWidth ? 2 : 1);

  const answerHeight = answer.tile * answerRows + answer.rowGap * (answerRows - 1);
  const tilesHeight = largestTile * tileRows;
  // Unlike the tiles, the gaps between them never shrink.
  const tileGapsHeight = sizes.tileGap * (tileRows - 1);
  const hasSigns = signs.length > 1;

  const roomyFixedHeight =
    tileGapsHeight +
    makeHeight +
    roomy.gap * 2 +
    (hasSigns ? signSize + roomy.innerGap : 0) +
    messageHeight +
    layout.minTouchTarget +
    roomy.innerGap * 2;
  const roomyScale =
    (contentHeight - roomyFixedHeight) / (sizes.target.height + answerHeight + tilesHeight);
  const isRoomy = !isSideBySide && roomyScale >= roomyMinScale;

  const compactPanelHeight =
    tileGapsHeight + messageHeight + layout.minTouchTarget + compact.innerGap * 2;
  const compactScale = isSideBySide
    ? Math.min(
        (contentHeight - compact.innerGap) / (sizes.target.height + answerHeight),
        (contentHeight - compactPanelHeight) / tilesHeight,
      )
    : (contentHeight - compactPanelHeight - compact.gap * 2) /
      (sizes.target.height + answerHeight + tilesHeight);

  const scale = Math.min(1, isRoomy ? roomyScale : compactScale);
  const answerWidth =
    answer.tile * numbersInRow +
    // On the phone, a full first row ends with a Number, and the next row starts with a Sign.
    answer.sign * (numbersInRow - 1) +
    answer.gap * (numbersInRow * 2 - 2);
  const answerScale = Math.min(scale, sideWidth / answerWidth);
  const tileSize = Math.min(
    largestTile * scale,
    (sideWidth - sizes.tileGap * (tilesPerRow - 1)) / tilesPerRow,
  );
  const compactSignSize = Math.min(
    layout.minTouchTarget,
    (sideWidth - compact.hintWidth) / signs.length - compact.signGap,
  );

  return {
    isRoomy,
    isSideBySide,
    /** Between the Target, the Answer and the panel below them. */
    gap: isRoomy ? roomy.gap : compact.gap,
    /** Between the rows of the panel. */
    innerGap: isRoomy ? roomy.innerGap : compact.innerGap,
    sideWidth,
    target: {
      makeSize: sizes.makeText,
      fontSize: Math.floor(sizes.target.text * scale),
      height: Math.floor(sizes.target.height * scale),
    },
    answer: {
      numbersPerRow: answer.numbersPerRow,
      tileSize: Math.floor(answer.tile * answerScale),
      signSize: Math.floor(answer.sign * answerScale),
      gap: Math.floor(answer.gap * answerScale),
      rowGap: Math.floor(answer.rowGap * answerScale),
    },
    tiles: { tilesPerRow, tileSize: Math.floor(tileSize), gap: sizes.tileGap },
    signs: {
      size: isRoomy ? signSize : Math.floor(compactSignSize),
      gap: isRoomy ? sizes.signGap : compact.signGap,
    },
    message: {
      fontSize: sizes.messageText,
      lineHeight: messageLineHeight,
      minHeight: messageHeight,
    },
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

export type MakeTheNumberLayout = ReturnType<typeof useMakeTheNumberLayout>;
