import type { Ref } from 'react';

import type { Brush } from './brush.types';

export type GameCanvasHandle = {
  /** Paints everything again, without rendering any component. */
  repaint: () => void;
};

export type GameCanvasProps = {
  ref?: Ref<GameCanvasHandle>;
  /** In px. Also the measures the Brush uses. */
  width: number;
  height: number;
  /** Paints the whole canvas, which is empty and see-through at the start. */
  onPaint: (brush: Brush) => void;
};
