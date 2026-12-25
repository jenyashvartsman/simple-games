import { Circle, Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const rocketPicture: HiddenPicture = {
  id: 'rocket',
  lineColor: '#2F4A9E',
  color: '#E9EEFB',
  dots: [
    [200, 28, 215, 28],
    [254, 120, 269, 120],
    [254, 222, 269, 222],
    [330, 322, 345, 322],
    [240, 292, 249, 307],
    [200, 352, 215, 352],
    [160, 292, 156, 307],
    [70, 322, 85, 330],
    [146, 222, 132, 222],
    [146, 120, 131, 135],
  ],
  details: (
    <>
      <Path d="M200 28L254 120H146Z" fill="#F0433A" />
      <Path d="M254 222L330 322L240 292Z" fill="#F0433A" />
      <Path d="M146 222L70 322L160 292Z" fill="#F0433A" />
      <Path d="M160 292H240L200 352Z" fill="#FF9F45" />
      <Circle cx={200} cy={174} r={31} fill="#2F4A9E" />
      <Circle cx={200} cy={174} r={22} fill="#8FD3F7" />
      <Stroke path="M160 292H240" width={8} color="#2F4A9E" />
      <Stroke path="M186 168Q190 158 200 158" width={5} color="#FFFFFF" />
    </>
  ),
};
