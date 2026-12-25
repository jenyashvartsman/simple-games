import { Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const gemPicture: HiddenPicture = {
  id: 'gem',
  lineColor: '#1573A8',
  color: '#7FD6F5',
  dots: [
    [128, 74, 114, 74],
    [200, 74, 191, 59],
    [272, 74, 287, 74],
    [315, 120, 330, 120],
    [358, 166, 373, 166],
    [279, 260, 294, 260],
    [200, 354, 215, 354],
    [121, 260, 121, 275],
    [42, 166, 42, 181],
    [85, 120, 66, 120],
  ],
  details: (
    <>
      <Path d="M128 74H272L254 166H146Z" fill="#C4EFFC" />
      <Path d="M146 166H254L200 354Z" fill="#A5E4FA" />
      <Stroke path="M42 166H358M128 74L146 166L200 354L254 166L272 74" width={7} color="#1573A8" />
      <Stroke path="M84 142L112 110" width={8} color="#FFFFFF" />
    </>
  ),
};
