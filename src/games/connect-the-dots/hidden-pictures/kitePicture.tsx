import { Circle, Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const kitePicture: HiddenPicture = {
  id: 'kite',
  lineColor: '#6A2FA0',
  color: '#C79BF2',
  dots: [
    [200, 28, 215, 28],
    [308, 140, 323, 140],
    [213, 262, 228, 258],
    [264, 288, 279, 288],
    [264, 350, 279, 350],
    [200, 320, 204, 335],
    [136, 350, 151, 358],
    [136, 288, 122, 296],
    [187, 262, 173, 258],
    [92, 140, 83, 155],
  ],
  details: (
    <>
      <Path d="M200 28L308 140H200Z" fill="#FFD23F" />
      <Path d="M200 140H92L200 262Z" fill="#FF9CC6" />
      <Path d="M200 262L264 288V350L200 320L136 350V288Z" fill="#8FDDA8" />
      <Stroke path="M200 28V262M92 140H308" width={7} color="#6A2FA0" />
      <Circle cx={200} cy={304} r={13} fill="#6A2FA0" />
    </>
  ),
};
