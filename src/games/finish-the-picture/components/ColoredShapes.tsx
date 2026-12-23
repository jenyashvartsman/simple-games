import { Path } from 'react-native-svg';

import type { Picture } from '../pictures/picture.types';

/** The colored parts of a left half, without its lines. For use inside an Svg. */
export function ColoredShapes({ shapes }: Pick<Picture, 'shapes'>) {
  return shapes.map(({ outline, area = outline, color }) => (
    // The thin stroke hides the gap between the two halves.
    <Path key={outline} d={area} fill={color} stroke={color} strokeWidth={2} />
  ));
}
