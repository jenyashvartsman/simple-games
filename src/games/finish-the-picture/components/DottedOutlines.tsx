import { Path } from 'react-native-svg';

import { finishThePictureColors } from '../finishThePictureColors';
import { Mirrored } from '../pictures/Mirrored';
import type { Picture } from '../pictures/picture.types';

/** The Missing Half as dotted lines to follow. For use inside an Svg. */
export function DottedOutlines({ shapes }: Pick<Picture, 'shapes'>) {
  return (
    <Mirrored>
      {shapes.map(({ outline }) => (
        <Path
          key={outline}
          d={outline}
          fill="none"
          stroke={finishThePictureColors.guide}
          strokeWidth={7}
          strokeLinecap="round"
          strokeDasharray="0.1 16"
        />
      ))}
    </Mirrored>
  );
}
