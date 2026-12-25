import { Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const duckPicture: HiddenPicture = {
  id: 'duck',
  lineColor: '#B36B00',
  color: '#FFD23F',
  dots: [
    [42, 142, 32, 158],
    [98, 108, 114, 118],
    [118, 69, 102, 60],
    [156, 50, 156, 31],
    [198, 58, 203, 40],
    [230, 107, 249, 107],
    [214, 164, 204, 180],
    [263, 179, 263, 198],
    [314, 171, 324, 187],
    [356, 146, 366, 130],
    [359, 212, 378, 212],
    [342, 274, 358, 284],
    [301, 322, 314, 335],
    [240, 342, 240, 361],
    [200, 342, 200, 361],
    [160, 342, 160, 361],
    [103, 316, 87, 326],
    [84, 257, 65, 257],
    [110, 200, 129, 200],
    [92, 164, 102, 148],
  ],
  details: (
    <>
      <Path d="M47 142L98 113L112 140L93 160Z" fill="#FF8A1F" />
      <Eye x={150} y={106} radius={15} />
      <Stroke path="M200 236Q240 292 300 238" width={9} color="#B36B00" />
    </>
  ),
};
