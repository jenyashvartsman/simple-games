import { Mirrored } from '@/shared/art/Mirrored';

import type { Picture } from '../pictures/picture.types';
import { ColoredShapes } from './ColoredShapes';
import { Outlines } from './Outlines';

/** Both halves colored in. The child's own Lines go on the right one. For use inside an Svg. */
export function WholePicture({ shapes, lineColor }: Pick<Picture, 'shapes' | 'lineColor'>) {
  return (
    <>
      <ColoredShapes shapes={shapes} />
      <Mirrored>
        <ColoredShapes shapes={shapes} />
      </Mirrored>
      <Outlines shapes={shapes} lineColor={lineColor} />
    </>
  );
}
