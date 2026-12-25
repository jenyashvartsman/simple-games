import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const fishPicture: HiddenPicture = {
  id: 'fish',
  lineColor: '#C2500A',
  color: '#FF9F45',
  dots: [
    [40, 200, 24, 210],
    [105, 125, 92, 112],
    [190, 100, 190, 81],
    [268, 152, 278, 168],
    [352, 92, 365, 79],
    [328, 200, 309, 200],
    [352, 308, 371, 308],
    [268, 248, 273, 230],
    [190, 300, 190, 319],
    [105, 275, 92, 288],
  ],
  details: (
    <>
      <Eye x={112} y={180} radius={17} />
      <Stroke path="M78 226Q98 246 122 234" width={7} />
      <Stroke path="M178 150Q208 200 178 250" width={8} color="#C2500A" />
      <Stroke path="M226 172Q242 200 226 228" width={8} color="#C2500A" />
    </>
  ),
};
