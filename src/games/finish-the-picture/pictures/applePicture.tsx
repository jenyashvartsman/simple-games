import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const applePicture: Picture = {
  id: 'apple',
  lineColor: '#A81E2C',
  shapes: [{ outline: 'M200 115C165 80 62 80 57 195C52 295 135 365 200 338', color: '#FF6B6B' }],
  startDetails: (
    <>
      <Stroke path="M200 110C198 90 204 70 214 55" width={8} color="#6B3F1D" />
      <Path d="M212 82C235 50 270 55 280 62C265 95 235 100 212 82Z" fill="#3DBE6B" />
    </>
  ),
  sideDetails: (
    <>
      <Eye x={160} y={195} radius={19} />
      <Circle cx={120} cy={235} r={13} fill="#FFA3A3" />
    </>
  ),
  middleDetails: <Stroke path="M178 236Q200 258 222 236" width={7} />,
};
