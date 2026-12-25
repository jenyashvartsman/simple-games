import { Circle, Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

const stone = '#5A3A8C';

export const castlePicture: Picture = {
  id: 'castle',
  lineColor: stone,
  shapes: [
    {
      outline:
        'M200 125L176 125L176 150L142 150L142 75L116 75L116 100L88 100L88 75L60 75L60 342L200 342',
      color: '#C9B0F2',
    },
    {
      outline: 'M200 235C168 235 148 260 148 292L148 342',
      area: 'M200 235C168 235 148 260 148 292L148 342L200 342',
      color: '#8F5A3A',
    },
    { outline: 'M88 165L116 165L116 210L88 210L88 165', color: '#FFE58A' },
  ],
  // The flag blows to one side, so it is not mirrored.
  startDetails: (
    <>
      <Stroke path="M200 122V60" width={7} color={stone} />
      <Path d="M203 60L245 75L203 90Z" fill="#F0433A" />
    </>
  ),
  sideDetails: <Circle cx={182} cy={300} r={6} fill="#FFD23F" />,
  middleDetails: <Stroke path="M200 240V338" width={5} color="#6B3F1D" />,
};
