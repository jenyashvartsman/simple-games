export type Point = { x: number; y: number };

/** Where a group of shapes goes. Its shapes are measured from this place. */
export type Placement = Point & { scale?: number; opacity?: number };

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
  /** Paints a group of shapes moved, scaled and faded together. */
  paintAt: (placement: Placement, paint: () => void) => void;
};
