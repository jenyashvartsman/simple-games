import { Circle, Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import type { Picture } from './picture.types';

const beak = '#FF8A1F';

export const owlPicture: Picture = {
  id: 'owl',
  lineColor: '#6B3F1D',
  shapes: [
    {
      outline: 'M200 88C175 88 150 76 118 48C92 110 74 165 74 222C74 305 130 350 200 350',
      color: '#D9A066',
    },
    {
      outline:
        'M182 152C182 169.7 167.7 184 150 184C132.3 184 118 169.7 118 152C118 134.3 132.3 120 150 120C167.7 120 182 134.3 182 152',
      color: '#FFF4DC',
    },
    { outline: 'M200 222C165 224 142 252 142 285C142 315 168 328 200 328', color: '#FFE3B0' },
  ],
  sideDetails: (
    <>
      <Circle cx={152} cy={154} r={17} fill={colors.ink} />
      <Circle cx={158} cy={148} r={6} fill="#FFFFFF" />
      <Stroke path="M172 262Q180 272 188 262M164 292Q172 302 180 292" width={5} color="#C98A4B" />
    </>
  ),
  middleDetails: (
    <Path
      d="M186 184H214L200 208Z"
      fill={beak}
      stroke={beak}
      strokeWidth={6}
      strokeLinejoin="round"
    />
  ),
};
