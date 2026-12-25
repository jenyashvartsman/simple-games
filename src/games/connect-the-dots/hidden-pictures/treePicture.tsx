import { Circle, Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const treePicture: HiddenPicture = {
  id: 'tree',
  lineColor: '#1F6B3A',
  color: '#6BD08C',
  dots: [
    [254, 44, 269, 44],
    [340, 130, 355, 130],
    [308, 238, 323, 238],
    [234, 252, 249, 260],
    [234, 358, 249, 358],
    [166, 358, 175, 373],
    [166, 252, 152, 260],
    [92, 238, 101, 253],
    [60, 130, 51, 145],
    [146, 44, 127, 44],
  ],
  details: (
    <>
      <Path d="M166 252H234V358H166Z" fill="#A8703F" />
      <Circle cx={128} cy={120} r={14} fill="#F0433A" />
      <Circle cx={262} cy={102} r={14} fill="#F0433A" />
      <Circle cx={204} cy={166} r={14} fill="#F0433A" />
      <Circle cx={116} cy={196} r={14} fill="#F0433A" />
      <Circle cx={288} cy={184} r={14} fill="#F0433A" />
      <Stroke path="M200 290V330" width={7} color="#7A4A25" />
    </>
  ),
};
