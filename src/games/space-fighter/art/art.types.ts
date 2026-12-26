/** One shape of a drawing: filled, or a line with round ends if it has a line width. */
export type ArtShape = { path: string; color: string; lineWidth?: number };

/** A drawing that an Svg and a canvas can both show. */
export type Art = {
  width: number;
  height: number;
  shapes: readonly ArtShape[];
};

/** Its place, its radius, its color and its opacity. */
export type SmallStar = readonly [
  x: number,
  y: number,
  radius: number,
  color: string,
  opacity: number,
];
