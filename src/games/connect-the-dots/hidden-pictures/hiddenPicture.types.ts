import type { ReactNode } from 'react';

import type { connectTheDotsText } from '../connectTheDotsText';
import type { Dot } from '../logic/dot.types';

/** An outline made of Dots. Its art is made of SVG shapes, without an Svg. */
export type HiddenPicture = {
  id: keyof typeof connectTheDotsText.hiddenPictures;
  lineColor: string;
  /** Fills the outline when the picture is found. */
  color: string;
  /** In the order they are joined. The outline closes by itself after the last one. */
  dots: readonly Dot[];
  /** What appears inside the outline when the picture is found, such as a face. */
  details: ReactNode;
};
