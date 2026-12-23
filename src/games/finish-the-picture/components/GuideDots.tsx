import { Circle } from 'react-native-svg';

import { finishThePictureColors } from '../finishThePictureColors';
import type { Point } from '../logic/drawing.types';

/** A few dots to join. For use inside an Svg. */
export function GuideDots({ dots }: { dots: readonly Point[] }) {
  return dots.map(({ x, y }) => (
    <Circle key={`${x}-${y}`} cx={x} cy={y} r={7} fill={finishThePictureColors.guide} />
  ));
}
