import type { NativeTouchEvent } from 'react-native';

import type { GameLayoutSizes } from '../game-layout/useGameLayout';
import { sheetSize } from './sheetSize';

/** The white paper that fills the play area, with the square Sheet in the middle of it. */
export type Paper = {
  width: number;
  height: number;
  cornerRadius: number;
  /** Width and height of the Sheet on the screen. */
  sheetWidth: number;
  /** Where the Sheet starts on the paper. */
  sheetLeft: number;
  sheetTop: number;
};

export function findPaper({ area, isWide }: GameLayoutSizes): Paper {
  const { width, height } = area;
  const sheetWidth = Math.min(width, height);
  return {
    width,
    height,
    cornerRadius: isWide ? 40 : 30,
    sheetWidth,
    sheetLeft: (width - sheetWidth) / 2,
    sheetTop: (height - sheetWidth) / 2,
  };
}

/** Where on the Sheet a touch of the paper is. Beside the Sheet, it is below 0 or above its size. */
export function findSheetPoint(
  { sheetWidth, sheetLeft, sheetTop }: Paper,
  { locationX, locationY }: NativeTouchEvent,
) {
  return {
    x: ((locationX - sheetLeft) / sheetWidth) * sheetSize,
    y: ((locationY - sheetTop) / sheetWidth) * sheetSize,
  };
}

/** For an Svg as large as the paper, so that what leaves the Sheet is not cut off. */
export function findPaperViewBox({ width, height, sheetWidth, sheetLeft, sheetTop }: Paper) {
  const unit = sheetSize / sheetWidth;
  return [-sheetLeft, -sheetTop, width, height].map((length) => length * unit).join(' ');
}

/** The place of the Sheet on the paper. */
export const findSheetPlace = ({ sheetWidth, sheetLeft, sheetTop }: Paper) =>
  ({
    position: 'absolute',
    left: sheetLeft,
    top: sheetTop,
    width: sheetWidth,
    height: sheetWidth,
  }) as const;
