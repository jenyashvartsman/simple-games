import { Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';

import type { Art } from '../art/art.types';

/** A drawing from the art folder. Shapes only, for use inside an Svg. */
export function ArtShapes({ art }: { art: Art }) {
  return art.shapes.map(({ path, color, lineWidth }, index) =>
    lineWidth === undefined ? (
      <Path key={index} d={path} fill={color} />
    ) : (
      <Stroke key={index} path={path} width={lineWidth} color={color} />
    ),
  );
}
