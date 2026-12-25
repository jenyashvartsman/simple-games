import { Circle, Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const crownPicture: HiddenPicture = {
  id: 'crown',
  lineColor: '#A86A00',
  color: '#FFD23F',
  dots: [
    [200, 66, 215, 66],
    [278, 214, 282, 199],
    [362, 118, 377, 118],
    [350, 227, 365, 227],
    [338, 336, 353, 336],
    [200, 336, 209, 351],
    [62, 336, 71, 351],
    [50, 227, 41, 242],
    [38, 118, 53, 118],
    [122, 214, 141, 214],
  ],
  details: (
    <>
      <Path d="M55 276H345L338 336H62Z" fill="#FFB02E" />
      <Circle cx={200} cy={306} r={15} fill="#F0433A" />
      <Circle cx={132} cy={306} r={12} fill="#1B9AD6" />
      <Circle cx={268} cy={306} r={12} fill="#1B9AD6" />
      <Circle cx={200} cy={190} r={13} fill="#A585FF" />
      <Stroke path="M55 276H345" width={7} color="#A86A00" />
    </>
  ),
};
