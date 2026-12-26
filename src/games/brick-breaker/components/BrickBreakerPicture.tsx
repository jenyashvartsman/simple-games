import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import { brickBreakerColors, brickColors } from '../brickBreakerColors';
import { BallFace } from './BallFace';

const columnLefts = [29, 173, 317, 461, 605];

/** Which columns still have a Brick: the Ball has broken the others. */
const [red, yellow, blue] = brickColors;
const rows = [
  { color: red, top: 50, columns: [0, 1, 2, 3, 4] },
  { color: yellow, top: 120, columns: [0, 1, 2, 4] },
  { color: blue, top: 190, columns: [0, 1, 4] },
];

/** The Ball on its way from the Paddle to a gap in the Bricks. */
export function BrickBreakerPicture() {
  const { paddle } = brickBreakerColors;

  return (
    <View style={styles.background}>
      <Svg width="100%" height="100%" viewBox="0 0 770 570">
        {rows.map(({ color, top, columns }) =>
          columns.map((column) => (
            <G
              key={`${color.name} ${column}`}
              transform={`translate(${columnLefts[column]} ${top})`}
            >
              <Rect width={136} height={62} rx={16} fill={color.edge} />
              <Rect width={136} height={53} rx={14} fill={color.face} />
              <G transform="translate(17 0) scale(1.7)">
                <Circle cx={20} cy={14} r={6.5} fill={colors.surface} />
                <Circle cx={40} cy={14} r={6.5} fill={colors.surface} />
                <Circle cx={21} cy={15} r={3.4} fill={colors.ink} />
                <Circle cx={41} cy={15} r={3.4} fill={colors.ink} />
                <Stroke path="M24 23Q30 29 36 23" width={2.8} />
              </G>
            </G>
          )),
        )}
        {/* Dots: dashes of almost no length, with round ends. */}
        <Path
          d="M330 455L470 262"
          stroke={colors.surface}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray="1 26"
        />
        <G transform="translate(452 206) scale(1.75)">
          <BallFace />
        </G>
        <Rect x={210} y={474} width={230} height={40} rx={20} fill={paddle.edge} />
        <Rect x={210} y={474} width={230} height={32} rx={16} fill={paddle.face} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: brickBreakerColors.background },
});
