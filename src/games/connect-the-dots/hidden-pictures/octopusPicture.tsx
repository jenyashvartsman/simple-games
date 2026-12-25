import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Eye x={160} y={166} radius={20} />
    <Circle cx={126} cy={206} r={13} fill="#FF9DAA" />
    <Circle cx={138} cy={86} r={9} fill="#E3CBFA" />
    <Circle cx={168} cy={70} r={6} fill="#E3CBFA" />
  </>
);

export const octopusPicture: HiddenPicture = {
  id: 'octopus',
  lineColor: '#6A2FA0',
  color: '#C79BF2',
  dots: [
    [200, 38, 200, 21],
    [166, 41, 162, 25],
    [132, 53, 124, 38],
    [105, 72, 93, 60],
    [85, 99, 70, 90],
    [75, 131, 59, 127],
    [74, 164, 57, 164],
    [81, 193, 65, 197],
    [90, 222, 107, 222],
    [88, 250, 104, 254],
    [71, 267, 80, 282],
    [48, 275, 39, 260],
    [32, 292, 17, 284],
    [41, 321, 32, 336],
    [69, 332, 69, 349],
    [98, 322, 106, 307],
    [113, 351, 104, 366],
    [144, 358, 152, 373],
    [164, 334, 156, 319],
    [177, 356, 189, 344],
    [200, 366, 200, 383],
    [224, 356, 232, 371],
    [236, 334, 228, 319],
    [257, 358, 257, 375],
    [287, 350, 302, 358],
    [302, 322, 287, 314],
    [332, 332, 332, 349],
    [360, 320, 375, 328],
    [368, 292, 383, 284],
    [352, 274, 360, 259],
    [328, 266, 320, 281],
    [312, 250, 297, 258],
    [310, 221, 293, 221],
    [320, 192, 336, 196],
    [326, 164, 343, 164],
    [325, 129, 341, 125],
    [314, 98, 329, 90],
    [294, 71, 306, 59],
    [266, 52, 274, 37],
    [232, 41, 236, 25],
  ],
  details: (
    <>
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Stroke path="M176 208Q200 232 224 208" width={7} />
    </>
  ),
};
