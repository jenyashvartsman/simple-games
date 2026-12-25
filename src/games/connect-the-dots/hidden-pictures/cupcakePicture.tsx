import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Eye x={166} y={152} radius={16} />
    <Circle cx={138} cy={184} r={10} fill="#FF7FB0" />
  </>
);

export const cupcakePicture: HiddenPicture = {
  id: 'cupcake',
  lineColor: '#A3476F',
  color: '#FFB3D1',
  dots: [
    [200, 34, 215, 34],
    [226, 64, 226, 49],
    [272, 88, 287, 88],
    [292, 130, 296, 115],
    [332, 154, 347, 154],
    [346, 204, 361, 204],
    [304, 226, 319, 230],
    [290, 290, 305, 290],
    [276, 354, 291, 354],
    [238, 354, 247, 369],
    [200, 354, 209, 369],
    [162, 354, 171, 369],
    [124, 354, 133, 369],
    [110, 290, 95, 305],
    [96, 226, 81, 241],
    [54, 204, 58, 219],
    [68, 154, 49, 159],
    [108, 130, 89, 125],
    [128, 88, 109, 93],
    [174, 64, 155, 59],
  ],
  details: (
    <>
      <Path d="M96 226H304L276 354H124Z" fill="#8FD3F7" />
      <Stroke
        path="M138 236L152 344M180 236L184 344M220 236L216 344M262 236L248 344"
        width={7}
        color="#4F9CC9"
      />
      <Path d="M200 34L226 64L200 84L174 64Z" fill="#F0433A" />
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Stroke path="M182 180Q200 198 218 180" width={7} />
      <Stroke
        path="M236 110L248 118M150 112L162 104M286 178L296 166M108 176L118 186"
        width={8}
        color="#FFD23F"
      />
      <Stroke path="M96 226H304" width={7} color="#A3476F" />
    </>
  ),
};
