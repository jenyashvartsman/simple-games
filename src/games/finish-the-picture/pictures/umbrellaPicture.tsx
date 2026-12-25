import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const umbrellaPicture: Picture = {
  id: 'umbrella',
  lineColor: '#B03A6E',
  shapes: [{ outline: 'M200 60C110 60 45 120 40 215L200 215', color: '#FF9CC6' }],
  startDetails: <Stroke path="M200 60V38M200 215V335C200 370 246 370 246 335" width={9} />,
  sideDetails: (
    <>
      <Stroke path="M196 66C160 95 138 150 134 206" width={6} color="#FFFFFF" />
      <Eye x={170} y={155} radius={14} />
    </>
  ),
  middleDetails: <Stroke path="M184 182Q200 198 216 182" width={6} />,
};
