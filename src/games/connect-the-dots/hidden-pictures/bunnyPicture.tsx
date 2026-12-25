import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Stroke path="M163 52Q152 80 160 112" width={15} color="#FF9CC6" />
    <Eye x={166} y={180} radius={16} />
    <Circle cx={142} cy={208} r={10} fill="#FFB3CF" />
    <Stroke path="M88 354Q100 344 118 350" width={6} color="#6A5272" />
  </>
);

export const bunnyPicture: HiddenPicture = {
  id: 'bunny',
  lineColor: '#6A5272',
  color: '#E6DDEC',
  dots: [
    [200, 132, 215, 136],
    [218, 108, 204, 108],
    [217, 83, 203, 87],
    [216, 58, 212, 43],
    [236, 24, 222, 28],
    [262, 50, 277, 50],
    [262, 96, 277, 96],
    [252, 134, 267, 134],
    [280, 166, 295, 166],
    [286, 206, 305, 206],
    [264, 240, 246, 251],
    [279, 258, 297, 247],
    [294, 276, 312, 265],
    [301, 299, 320, 294],
    [308, 322, 327, 317],
    [344, 346, 363, 346],
    [320, 374, 339, 374],
    [290, 374, 290, 389],
    [260, 374, 260, 389],
    [230, 370, 230, 385],
    [200, 366, 200, 381],
    [170, 370, 174, 385],
    [140, 374, 140, 389],
    [110, 374, 110, 389],
    [80, 374, 80, 389],
    [56, 346, 47, 361],
    [92, 322, 73, 317],
    [99, 299, 80, 294],
    [106, 276, 87, 271],
    [121, 258, 103, 247],
    [136, 240, 155, 240],
    [114, 206, 105, 221],
    [120, 166, 102, 177],
    [148, 134, 129, 134],
    [138, 96, 123, 111],
    [138, 50, 123, 65],
    [164, 24, 183, 24],
    [184, 58, 193, 43],
    [183, 83, 164, 83],
    [182, 108, 163, 108],
  ],
  details: (
    <>
      <Circle cx={200} cy={300} r={52} fill="#FFFFFF" />
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Path d="M188 200H212L200 212Z" fill="#FF7F93" />
      <Stroke path="M184 220Q194 228 200 214Q206 228 216 220" width={5} />
    </>
  ),
};
