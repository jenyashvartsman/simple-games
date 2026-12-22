import { Ellipse } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

import { BlockBody } from './BlockBody';

/** Surprised, with solid dark eyes and a round open mouth. */
export function WhiteFace() {
  return (
    <>
      <BlockBody color="White" />
      <Ellipse cx={30} cy={36} rx={8} ry={13} fill={colors.ink} />
      <Ellipse cx={70} cy={36} rx={8} ry={13} fill={colors.ink} />
      <Ellipse cx={50} cy={68} rx={11} ry={13} fill={colors.ink} />
    </>
  );
}
