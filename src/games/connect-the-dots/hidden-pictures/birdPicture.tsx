import { Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const birdPicture: HiddenPicture = {
  id: 'bird',
  lineColor: '#1573A8',
  color: '#6DC3F2',
  dots: [
    [38, 152, 42, 167],
    [78, 128, 64, 124],
    [100, 88, 86, 92],
    [140, 62, 126, 58],
    [186, 66, 201, 66],
    [218, 96, 233, 96],
    [236, 140, 245, 125],
    [274, 166, 270, 151],
    [322, 164, 313, 149],
    [380, 138, 361, 133],
    [370, 192, 385, 207],
    [336, 228, 355, 228],
    [304, 272, 323, 272],
    [262, 306, 281, 306],
    [210, 320, 228, 331],
    [160, 308, 175, 323],
    [118, 276, 118, 291],
    [92, 232, 83, 247],
    [86, 194, 68, 205],
    [70, 166, 55, 181],
  ],
  details: (
    <>
      <Path d="M38 152L78 128L92 152L70 166Z" fill="#FF9A2E" />
      <Path d="M100 220Q150 200 176 262Q180 298 162 306L118 276Z" fill="#D4F0FD" />
      <Eye x={134} y={114} radius={17} />
      <Path d="M186 176Q262 166 296 206Q262 262 212 246Q180 222 186 176Z" fill="#2E97D4" />
      <Stroke path="M212 206Q240 214 262 202" width={6} color="#1573A8" />
      <Stroke
        path="M186 326V356M186 356L168 364M186 356L202 364M232 324V356M232 356L214 364M232 356L248 364"
        width={7}
        color="#FF9A2E"
      />
    </>
  ),
};
