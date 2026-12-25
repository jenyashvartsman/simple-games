import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from '../pictures/picture.types';

/** How thick Pictures and the child's Lines are drawn, on the Sheet. */
export const lineWidth = 10;

/** The drawn lines of a left half. For use inside an Svg. */
export function Outlines({ shapes, lineColor }: Pick<Picture, 'shapes' | 'lineColor'>) {
  return shapes.map(({ outline }) => (
    <Stroke key={outline} path={outline} width={lineWidth} color={lineColor} />
  ));
}
