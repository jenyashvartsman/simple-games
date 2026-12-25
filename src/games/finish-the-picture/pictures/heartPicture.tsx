import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const heartPicture: Picture = {
  id: 'heart',
  lineColor: '#C4233B',
  shapes: [{ outline: 'M200 125C180 70 65 55 50 155C40 235 140 290 200 345', color: '#FF6B7A' }],
  sideDetails: (
    <>
      <Eye x={160} y={170} radius={19} />
      <Circle cx={125} cy={212} r={13} fill="#FF9DAA" />
    </>
  ),
  middleDetails: <Stroke path="M178 208Q200 230 222 208" width={7} />,
};
