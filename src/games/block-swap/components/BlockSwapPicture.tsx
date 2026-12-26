import { StyleSheet, View } from 'react-native';
import Svg, { G, Path, Rect } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

import { BlockBody } from './faces/BlockBody';
import { BlueFace } from './faces/BlueFace';
import { RedFace } from './faces/RedFace';
import { YellowFace } from './faces/YellowFace';

const inPlace = (x: number, y: number) => `translate(${x} ${y}) scale(0.76) translate(-50 -50)`;
const swapping = (x: number, y: number, tilt: number) =>
  `translate(${x} ${y}) rotate(${tilt}) scale(0.8) translate(-50 -50)`;

/** One Swap away from solved: the red and yellow blocks in the middle are trading places. */
export function BlockSwapPicture() {
  return (
    <View style={styles.background}>
      <Svg width="100%" height="100%" viewBox="0 0 400 300">
        <Rect x={66} y={16} width={268} height={268} rx={34} fill={colors.board} />
        <G transform={inPlace(116, 66)}>
          <BlockBody color="Red" />
          <RedFace />
        </G>
        <G transform={inPlace(284, 66)}>
          <BlockBody color="Red" />
          <RedFace />
        </G>
        <G transform={inPlace(116, 150)}>
          <BlockBody color="Yellow" />
          <YellowFace />
        </G>
        <G transform={inPlace(284, 150)}>
          <BlockBody color="Yellow" />
          <YellowFace />
        </G>
        <G transform={inPlace(116, 234)}>
          <BlockBody color="Blue" />
          <BlueFace />
        </G>
        <G transform={inPlace(200, 234)}>
          <BlockBody color="Blue" />
          <BlueFace />
        </G>
        <G transform={inPlace(284, 234)}>
          <BlockBody color="Blue" />
          <BlueFace />
        </G>
        <G transform={swapping(186, 58, -9)}>
          <BlockBody color="Yellow" />
          <YellowFace />
        </G>
        <G transform={swapping(214, 158, 9)}>
          <BlockBody color="Red" />
          <RedFace />
        </G>
        <Path
          d="M246 84Q262 108 252 128M242 122L251 131L261 121M154 134Q138 110 148 90M138 97L149 87L158 97"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: colors.ink },
});
