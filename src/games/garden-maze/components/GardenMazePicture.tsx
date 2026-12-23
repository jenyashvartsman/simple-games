import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

import { gardenMazeColors } from '../gardenMazeColors';
import { Mouse } from './Mouse';

const columnCenters = [160, 310, 460, 610];
const rowCenters = [135, 285, 435];

/** The Mouse at a fork: one way up, one way right, and the Cheese in the dark. */
export function GardenMazePicture() {
  const { hedge, ground, groundDot, path, visitedDot } = gardenMazeColors;

  return (
    <View style={styles.background}>
      <Svg width="100%" height="100%" viewBox="0 0 770 570">
        <Rect x={50} y={25} width={670} height={520} rx={64} fill={hedge} />
        <Rect x={75} y={50} width={620} height={470} rx={42} fill={ground} />
        {columnCenters.map((x) =>
          rowCenters.map((y) => <Circle key={`${x}-${y}`} cx={x} cy={y} r={9} fill={groundDot} />),
        )}
        <Rect x={95} y={220} width={430} height={130} rx={34} fill={path} />
        <Rect x={245} y={70} width={130} height={280} rx={34} fill={path} />
        <Path
          d="M286 147L310 123L334 147M448 261L472 285L448 309"
          fill="none"
          stroke={colors.ink}
          strokeWidth={16}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Circle cx={160} cy={285} r={18} fill={visitedDot} />
        {/* A chunkier piece than the one in the Maze, as in the mockup. */}
        <G transform="translate(558 391)">
          <Path d="M0 44L96 0Q108 20 108 44Z" fill="#FFE27A" />
          <Rect y={44} width={108} height={44} rx={4} fill="#FFC52E" />
          <Circle cx={28} cy={66} r={11} fill="#E8A008" />
          <Circle cx={66} cy={58} r={7} fill="#E8A008" />
          <Circle cx={88} cy={74} r={7} fill="#E8A008" />
        </G>
        <G transform="translate(310 293) scale(0.86)">
          <Mouse />
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: gardenMazeColors.night },
});
