import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';

import { connectTheDotsColors } from '../connectTheDotsColors';
import { fishPicture } from '../hidden-pictures/fishPicture';
import { JoinedLine } from './JoinedLine';
import { digitShapes, pictureDigits } from './pictureDigits';

const joinedCount = 6;

/** A fish with its first Dots joined. */
export function ConnectTheDotsPicture() {
  const { dots, lineColor } = fishPicture;

  return (
    <View style={styles.background}>
      <Svg width="100%" height="100%" viewBox="0 0 770 570">
        <Rect x={115} y={55} width={540} height={460} rx={48} fill={connectTheDotsColors.sheet} />
        <G transform="translate(150 50) scale(1.175)">
          <JoinedLine points={dots.slice(0, joinedCount)} width={11} color={lineColor} />
          {dots.map(([x, y], position) => (
            <Circle
              key={position}
              cx={x}
              cy={y}
              r={9}
              fill={position < joinedCount ? lineColor : connectTheDotsColors.dot}
            />
          ))}
          {pictureDigits.map(({ digit, x, y }, index) => (
            <Path
              key={index}
              d={digitShapes[digit]}
              transform={`translate(${x} ${y}) scale(0.013 -0.013)`}
              fill={connectTheDotsColors.number}
            />
          ))}
          <Circle cx={112} cy={180} r={21} fill={lineColor} />
          <Eye x={112} y={180} radius={17} />
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: connectTheDotsColors.background },
});
