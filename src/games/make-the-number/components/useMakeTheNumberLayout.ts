import { useWindowDimensions } from 'react-native';

import { useGameLayout } from '@/shared/game-layout/useGameLayout';

import type { PuzzleRules } from '../logic/puzzle.types';

type LargestSizes = {
  /** Text of the Target. Its line is lower, because digits have no tails. */
  target: number;
  /** Numbers in the Answer. */
  answer: number;
  /** Numbers and Signs to pick from. */
  tile: number;
  sign: number;
};

/** Height of the Target divided by the size of its text. */
const targetLine = 0.86;
/** Size of a Sign in the Answer divided by that of a Number. */
const answerSignShare = 0.55;

/** Widths of the content that these sizes were drawn for. They grow and shrink with it. */
const tallWidth = 374;
const shortTallWidth = 304;
const shortWideWidth = 544;

const between = (min: number, size: number, max: number) => Math.min(max, Math.max(min, size));

/** Sizes of the Game screen. Everything the child needs fits below the top bar. */
export function useMakeTheNumberLayout({ signs, numbersShown, numbersUsed }: PuzzleRules) {
  const layout = useGameLayout();
  const { width, height } = useWindowDimensions();
  const { isWide, isShort, contentWidth, heightBelowTopBar, rowGap } = layout;
  const hasSigns = signs.length > 1;
  /**
   * In phone landscape the message is next to the Target, and the Signs next to the Numbers.
   * One below the other, they would be too small to tap.
   */
  const isCompact = isWide && isShort;

  const findLargestSizes = (): LargestSizes => {
    if (isCompact) {
      const unit = contentWidth / shortWideWidth;
      const sign = signs.length > 2 ? 48 : 56;
      return { target: 86 * unit, answer: 68 * unit, tile: 62 * unit, sign: sign * unit };
    }
    if (isWide) {
      const answerShare = { 3: 0.17, 4: 0.144 }[numbersUsed] ?? 0.116;
      return {
        target: height * 0.17,
        answer: Math.min(width * answerShare, height * 0.2),
        tile: Math.min(width * 0.14, height * 0.19),
        sign: Math.min(width * 0.09, height * 0.12),
      };
    }
    if (isShort) {
      const unit = contentWidth / shortTallWidth;
      const tile = numbersShown === 4 ? 100 : 70;
      return { target: 78 * unit, answer: 64 * unit, tile: tile * unit, sign: 56 * unit };
    }
    const unit = contentWidth / tallWidth;
    const tile = { 4: 138, 5: 108 }[numbersShown] ?? 102;
    return { target: 116 * unit, answer: 82 * unit, tile: tile * unit, sign: 76 * unit };
  };
  const largest = findLargestSizes();

  const tallTilesPerRow = numbersShown === 4 ? 2 : 3;
  const tilesPerRow = isWide ? numbersShown : tallTilesPerRow;
  const tileRows = Math.ceil(numbersShown / tilesPerRow);
  const numbersPerRow = isWide ? numbersUsed : 3;
  const answerRows = Math.ceil(numbersUsed / numbersPerRow);

  const wideGap = isCompact ? 5 : width * 0.014;
  const tileGap = isWide ? wideGap : isShort ? 8 : 10;
  const answerGap = isWide ? (isCompact ? 6 : width * 0.011) : isShort ? 6 : 8;
  const answerRowGap = isShort ? 8 : 10;
  const signGap = isCompact ? 5 : isShort ? 14 : 20;

  const messageSize = Math.round(
    isWide ? between(18, height * 0.03, 28) : between(16, contentWidth * 0.049, 26),
  );
  const messageLine = Math.round(messageSize * 1.3);
  // Always as tall as the longest message, so nothing jumps when it changes.
  const messageLines = !isWide && contentWidth < messageSize * 19.2 ? 2 : 1;
  const messageHeight = messageLine * messageLines;

  const hasSignRow = hasSigns && !isCompact;
  const partCount = 3 + (hasSignRow ? 1 : 0) + (isCompact ? 0 : 1);
  const fixedHeight =
    rowGap * (partCount - 1) +
    answerRowGap * (answerRows - 1) +
    tileGap * (tileRows - 1) +
    (isCompact ? 0 : messageHeight);
  const largestHeight =
    largest.target * targetLine +
    largest.answer * answerRows +
    largest.tile * tileRows +
    (hasSignRow ? largest.sign : 0);
  const scale = Math.min(1, (heightBelowTopBar - fixedHeight) / largestHeight);

  const answerSize = Math.floor(largest.answer * scale);
  const targetSize = Math.floor(largest.target * scale);
  const wideTitle = isCompact ? 36 : between(40, height * 0.09, 90);
  const titleSize = Math.round(isWide ? wideTitle : between(38, contentWidth * 0.123, 72));

  return {
    layout,
    isCompact,
    target: {
      makeSize: Math.round(targetSize * 0.28),
      fontSize: targetSize,
      height: Math.floor(targetSize * targetLine),
    },
    answer: {
      numbersPerRow,
      tileSize: answerSize,
      signSize: Math.floor(answerSize * answerSignShare),
      gap: Math.floor(answerGap),
      rowGap: answerRowGap,
    },
    tiles: {
      tilesPerRow,
      tileSize: Math.floor(largest.tile * scale),
      gap: Math.floor(tileGap),
    },
    signs: { size: Math.floor(largest.sign * scale), gap: signGap },
    message: {
      fontSize: messageSize,
      lineHeight: messageLine,
      minHeight: isCompact ? undefined : messageHeight,
    },
    title: { fontSize: titleSize, lineHeight: Math.round(titleSize * 1.05) },
  };
}

export type MakeTheNumberLayout = ReturnType<typeof useMakeTheNumberLayout>;
