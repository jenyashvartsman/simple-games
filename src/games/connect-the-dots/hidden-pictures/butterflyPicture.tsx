import { Circle } from 'react-native-svg';

import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Circle cx={104} cy={104} r={24} fill="#FFD23F" />
    <Circle cx={126} cy={262} r={19} fill="#FF9CC6" />
    <Circle cx={146} cy={136} r={11} fill="#E3D6FF" />
  </>
);

export const butterflyPicture: HiddenPicture = {
  id: 'butterfly',
  lineColor: '#5B35B0',
  color: '#B79BFF',
  dots: [
    [200, 130, 200, 115],
    [240, 72, 226, 72],
    [300, 42, 286, 34],
    [356, 68, 371, 68],
    [360, 130, 375, 130],
    [298, 194, 313, 194],
    [338, 246, 353, 246],
    [312, 310, 327, 310],
    [256, 320, 265, 335],
    [218, 262, 237, 262],
    [200, 292, 219, 292],
    [182, 262, 163, 262],
    [144, 320, 163, 320],
    [88, 310, 103, 325],
    [62, 246, 47, 261],
    [102, 194, 83, 194],
    [40, 130, 36, 145],
    [44, 68, 26, 79],
    [100, 42, 81, 37],
    [160, 72, 179, 72],
  ],
  details: (
    <>
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Stroke path="M200 134V276" width={22} />
      <Stroke path="M198 126Q196 100 185 80M202 126Q204 100 215 80" width={6} />
      <Circle cx={183} cy={76} r={7} fill="#35193E" />
      <Circle cx={217} cy={76} r={7} fill="#35193E" />
    </>
  ),
};
