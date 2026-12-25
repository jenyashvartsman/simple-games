import { Circle, Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const boatPicture: HiddenPicture = {
  id: 'boat',
  lineColor: '#1F5FA0',
  color: '#FFFFFF',
  dots: [
    [176, 34, 191, 34],
    [334, 210, 349, 210],
    [206, 210, 220, 224],
    [206, 264, 215, 249],
    [364, 264, 379, 264],
    [308, 348, 323, 348],
    [92, 348, 101, 363],
    [36, 264, 32, 279],
    [176, 264, 162, 250],
    [176, 210, 161, 225],
  ],
  details: (
    <>
      <Path d="M176 34L334 210H176Z" fill="#FFD23F" />
      <Path d="M176 210H206V264H176Z" fill="#9A6240" />
      <Path d="M36 264H364L308 348H92Z" fill="#F0655A" />
      <Stroke path="M176 150L276 150" width={8} color="#FF9F45" />
      <Circle cx={130} cy={304} r={13} fill="#FFFFFF" />
      <Circle cx={200} cy={304} r={13} fill="#FFFFFF" />
      <Circle cx={270} cy={304} r={13} fill="#FFFFFF" />
      <Stroke
        path="M40 372Q60 356 80 372T120 372T160 372T200 372T240 372T280 372T320 372T360 372"
        width={7}
        color="#6DB9EE"
      />
    </>
  ),
};
