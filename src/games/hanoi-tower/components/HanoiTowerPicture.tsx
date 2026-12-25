import { StyleSheet, View } from 'react-native';
import Svg, { G, Rect } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import { hanoiTowerColors, ringColors } from '../hanoiTowerColors';
import { PegStar } from './PegStar';
import { RingFace } from './RingFace';

const pegCenters = [165, 385, 605];

/** The red Ring is in the air, and the others wait on the first Peg. */
const [red, yellow, blue, green] = ringColors;
const rings = [
  { color: green, x: 63, y: 390, width: 204 },
  { color: blue, x: 81, y: 328, width: 168 },
  { color: yellow, x: 99, y: 266, width: 132 },
  { color: red, x: 386, y: 92, width: 108 },
];

/** A Tower on the first Peg, with its smallest Ring on the way to the Star Peg. */
export function HanoiTowerPicture() {
  const { peg, base } = hanoiTowerColors;

  return (
    <View style={styles.background}>
      <Svg width="100%" height="100%" viewBox="0 0 770 570">
        {pegCenters.map((x) => (
          <Rect key={x} x={x - 12} y={190} width={24} height={280} rx={12} fill={peg} />
        ))}
        <Rect x={55} y={452} width={660} height={58} rx={20} fill={base} />
        <G transform="translate(579 455) scale(2.15)">
          <PegStar />
        </G>
        {rings.map(({ color, x, y, width }) => (
          <G key={color.name}>
            <Rect x={x} y={y} width={width} height={62} rx={31} fill={color.edge} />
            <Rect x={x} y={y} width={width} height={53} rx={26.5} fill={color.face} />
            <G transform={`translate(${x + width / 2 - 52.7} ${y + 4.27}) scale(1.757)`}>
              <RingFace />
            </G>
          </G>
        ))}
        <Stroke
          path="M172 205C180 145 240 112 330 112M524 118C580 122 604 142 605 168M582 148L605 172L628 148"
          width={12}
          color={colors.textOnDark}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: hanoiTowerColors.background },
});
