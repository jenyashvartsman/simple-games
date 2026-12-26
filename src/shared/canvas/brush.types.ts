export type Point = { x: number; y: number };

/** Where a group of shapes goes. Its shapes are measured from this place. */
export type Placement = Point & {
  scale?: number;
  /** In degrees, clockwise. */
  turn?: number;
  opacity?: number;
};

/** A drawing that never changes. Keep it outside components, because canvases remember it. */
export type Stamp = { width: number; height: number; paint: (brush: Brush) => void };

/** Paints on a canvas. It works the same on the web and on phones. */
export type Brush = {
  /** A box with round corners. */
  fillBox: (
    box: { left: number; top: number; width: number; height: number },
    cornerRadius: number,
    color: string,
  ) => void;
  fillCircle: (center: Point, radius: number, color: string) => void;
  /** A line with round ends. It bends toward a point, which it does not touch. */
  drawCurve: (
    curve: { from: Point; toward: Point; to: Point },
    lineWidth: number,
    color: string,
  ) => void;
  /** The shape of an SVG path. Never make up new paths while playing: canvases remember them. */
  fillPath: (path: string, color: string) => void;
  /** A line with round ends and corners, along an SVG path. */
  drawPath: (path: string, lineWidth: number, color: string) => void;
  /** Paints a drawing with many shapes, faster than shape by shape. */
  paintStamp: (stamp: Stamp) => void;
  /** Paints a group of shapes moved, turned, scaled and faded together. */
  paintAt: (placement: Placement, paint: () => void) => void;
};
