import { StyleSheet, View } from 'react-native';
import Svg, { G, Path, Rect } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import { finishThePictureColors } from '../finishThePictureColors';
import { butterflyPicture, butterflyWingSpots } from '../pictures/butterflyPicture';
import { ColoredShapes } from './ColoredShapes';
import { DottedOutlines } from './DottedOutlines';
import { MiddleLine } from './MiddleLine';
import { lineWidth, Outlines } from './Outlines';

/** A pencil that has just started on the right half of a butterfly. */
export function FinishThePicturePicture() {
  const { shapes, lineColor, startDetails } = butterflyPicture;

  return (
    <View style={styles.background}>
      <Svg width="100%" height="100%" viewBox="0 0 770 570">
        <Rect x={145} y={45} width={480} height={480} rx={48} fill={finishThePictureColors.sheet} />
        <G transform="translate(168 72) scale(1.08)">
          <MiddleLine />
          <DottedOutlines shapes={shapes} />
          <ColoredShapes shapes={shapes} />
          {butterflyWingSpots}
          <Outlines shapes={shapes} lineColor={lineColor} />
          <Stroke path="M200 165C230 80 330 40 352 112" width={lineWidth} color={lineColor} />
          {startDetails}
          <G transform="translate(352 118) rotate(38)">
            <Path d="M0 0L-15 -34H15Z" fill="#FFE3B0" />
            <Path d="M0 0L-6 -13H6Z" fill={colors.ink} />
            <Rect x={-15} y={-134} width={30} height={100} fill="#FFD23F" />
            <Rect x={-5} y={-134} width={10} height={100} fill="#FFE58A" />
            <Rect x={-15} y={-150} width={30} height={18} fill="#D5CEDC" />
            <Rect x={-15} y={-172} width={30} height={24} rx={9} fill="#FF9CC6" />
          </G>
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: finishThePictureColors.background },
});
