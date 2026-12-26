import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import { alienArt } from '../art/alienArt';
import type { Art } from '../art/art.types';
import { burstArt } from '../art/flyingArt';
import { shipArt } from '../art/shipArt';
import { pictureStars } from '../art/smallStars';
import { spaceFighterColors } from '../spaceFighterColors';
import { ArtShapes } from './ArtShapes';

type PlacedArt = { art: Art; x: number; y: number; turn: number; scale: number };

const placedArt: readonly PlacedArt[] = [
  { art: alienArt.pink, x: 180, y: 130, turn: -6, scale: 2.1 },
  { art: alienArt.yellow, x: 345, y: 95, turn: 4, scale: 2.1 },
  { art: alienArt.blue, x: 510, y: 125, turn: -3, scale: 2.1 },
  { art: alienArt.green, x: 650, y: 205, turn: 8, scale: 2.1 },
  { art: burstArt, x: 400, y: 262, turn: 10, scale: 1.9 },
  { art: alienArt.red, x: 160, y: 300, turn: -10, scale: 2.1 },
  { art: shipArt, x: 400, y: 500, turn: 0, scale: 2.7 },
];

/** The Ship zapping a row of Aliens, with a planet behind. It stands on the bottom edge. */
export function SpaceFighterPicture() {
  return (
    <View style={styles.background}>
      <Svg width="100%" height="100%" viewBox="0 0 800 600" preserveAspectRatio="xMidYMax meet">
        {pictureStars.map(([x, y, radius, color, opacity]) => (
          <Circle key={`${x} ${y}`} cx={x} cy={y} r={radius} fill={color} opacity={opacity} />
        ))}
        <Circle cx={690} cy={560} r={210} fill="#24348F" />
        <Path d="M690 350a210 210 0 0 0-170 333a230 230 0 0 1 170-333Z" fill="#3448B8" />
        <Circle cx={650} cy={470} r={26} fill="#1B2873" />
        <Circle cx={735} cy={520} r={40} fill="#1B2873" />
        <Ellipse
          cx={690}
          cy={555}
          rx={300}
          ry={44}
          fill="none"
          stroke="#6C83F0"
          strokeWidth={14}
          transform="rotate(-14 690 555)"
        />
        {[325, 372].map((top) => (
          <Rect
            key={top}
            x={394}
            y={top}
            width={12}
            height={40}
            rx={6}
            fill={spaceFighterColors.zap}
          />
        ))}
        {placedArt.map(({ art, x, y, turn, scale }) => (
          <G
            key={`${x} ${y}`}
            transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale}) translate(${-art.width / 2} ${-art.height / 2})`}
          >
            <ArtShapes art={art} />
          </G>
        ))}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: spaceFighterColors.sky },
});
