import type { ReactNode } from 'react';

import type { finishThePictureText } from '../finishThePictureText';
import type { Point } from '../logic/drawing.types';

/** One colored part of the left half. The right half is its mirror image. */
export type PictureShape = {
  /** SVG path of M, L and C commands with absolute positions, on the 400 by 400 Sheet. */
  outline: string;
  color: string;
  /** What to color in, if closing the outline with a straight line is not right. */
  area?: string;
};

/** A drawing that is the same on both sides. Its art is made of SVG shapes, without an Svg. */
export type Picture = {
  id: keyof typeof finishThePictureText.pictures;
  lineColor: string;
  shapes: readonly PictureShape[];
  /** Dots to join on the Missing Half, for a level that shows them. */
  guideDots?: readonly Point[];
  /** Details that are there from the start, on both sides. */
  startDetails?: ReactNode;
  /** Details of the left half that appear on both sides when the Picture is finished. */
  sideDetails?: ReactNode;
  /** Details in the middle that appear when the Picture is finished. */
  middleDetails?: ReactNode;
};
