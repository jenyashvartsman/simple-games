import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Eye x={160} y={124} radius={14} />
    <Circle cx={132} cy={230} r={14} fill="#FFB08A" />
  </>
);

export const crabPicture: HiddenPicture = {
  id: 'crab',
  lineColor: '#A32A22',
  color: '#FF7D5C',
  dots: [
    [200, 152, 200, 167],
    [222, 148, 231, 163],
    [226, 106, 212, 114],
    [254, 106, 269, 106],
    [258, 154, 273, 146],
    [290, 172, 290, 157],
    [318, 142, 304, 142],
    [300, 96, 291, 111],
    [318, 48, 304, 56],
    [338, 90, 338, 75],
    [370, 58, 351, 58],
    [380, 112, 384, 127],
    [352, 152, 371, 152],
    [330, 192, 349, 192],
    [378, 246, 382, 261],
    [320, 250, 301, 255],
    [358, 302, 377, 302],
    [296, 284, 311, 299],
    [302, 338, 321, 338],
    [262, 308, 262, 323],
    [200, 320, 218, 331],
    [138, 308, 153, 323],
    [98, 338, 117, 338],
    [104, 284, 89, 299],
    [42, 302, 60, 313],
    [80, 250, 99, 250],
    [22, 246, 37, 261],
    [70, 192, 51, 192],
    [48, 152, 39, 167],
    [20, 112, 16, 127],
    [30, 58, 49, 58],
    [62, 90, 62, 75],
    [82, 48, 101, 48],
    [100, 96, 115, 81],
    [82, 142, 101, 142],
    [110, 172, 114, 157],
    [142, 154, 124, 143],
    [146, 106, 128, 117],
    [174, 106, 193, 106],
    [178, 148, 182, 133],
  ],
  details: (
    <>
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Stroke path="M170 226Q200 258 230 226" width={8} />
      <Stroke path="M170 286Q200 296 230 286" width={6} color="#D9512F" />
      <Circle cx={176} cy={190} r={6} fill="#FFB08A" />
      <Circle cx={204} cy={180} r={6} fill="#FFB08A" />
      <Circle cx={230} cy={194} r={6} fill="#FFB08A" />
    </>
  ),
};
