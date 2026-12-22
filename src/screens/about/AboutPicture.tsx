import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

/**
 * Four smiling blocks, drawn for this screen.
 * It does not reuse the faces of Block Swap, because screens never import from a game.
 */
export function AboutPicture() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 640 230">
      <G transform="translate(90 150) rotate(-8) scale(1.2) translate(-50 -50)">
        <Rect x={2} y={6} width={96} height={92} rx={22} fill="#C22A22" />
        <Rect x={2} y={2} width={96} height={88} rx={22} fill="#F0433A" />
        <Circle cx={50} cy={38} r={18} fill="#FFFFFF" />
        <Circle cx={50} cy={40.16} r={9.9} fill={colors.ink} />
        <Path
          d="M36 66Q50 78 64 66"
          fill="none"
          stroke={colors.ink}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <G transform="translate(243 130) rotate(5) scale(1.4) translate(-50 -50)">
        <Rect x={2} y={6} width={96} height={92} rx={22} fill="#E0A800" />
        <Rect x={2} y={2} width={96} height={88} rx={22} fill="#FFD23F" />
        <Circle cx={33} cy={40} r={11} fill="#FFFFFF" />
        <Circle cx={33} cy={41.32} r={6.05} fill={colors.ink} />
        <Circle cx={67} cy={40} r={11} fill="#FFFFFF" />
        <Circle cx={67} cy={41.32} r={6.05} fill={colors.ink} />
        <Path d="M30 60H70Q68 82 50 82Q32 82 30 60Z" fill={colors.ink} />
        <Path d="M40 78Q50 68 60 78Q50 84 40 78Z" fill="#F0433A" />
      </G>
      <G transform="translate(398 150) rotate(-4) scale(1.2) translate(-50 -50)">
        <Rect x={2} y={6} width={96} height={92} rx={22} fill="#0F76B3" />
        <Rect x={2} y={2} width={96} height={88} rx={22} fill="#1B9AD6" />
        <Circle cx={34} cy={38} r={12} fill="#FFFFFF" />
        <Circle cx={34} cy={39.44} r={6.6} fill={colors.ink} />
        <Circle cx={66} cy={38} r={12} fill="#FFFFFF" />
        <Circle cx={66} cy={39.44} r={6.6} fill={colors.ink} />
        <Path
          d="M30 64H70"
          fill="none"
          stroke={colors.ink}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path d="M40 66H50V77H40ZM51 66H61V77H51Z" fill="#FFFFFF" />
      </G>
      <G transform="translate(545 142) rotate(8) scale(1.3) translate(-50 -50)">
        <Rect x={2} y={6} width={96} height={92} rx={22} fill="#7B55D9" />
        <Rect x={2} y={2} width={96} height={88} rx={22} fill="#A585FF" />
        <Circle cx={24} cy={42} r={9} fill="#FFFFFF" />
        <Circle cx={24} cy={43.08} r={4.95} fill={colors.ink} />
        <Circle cx={50} cy={32} r={11} fill="#FFFFFF" />
        <Circle cx={50} cy={33.32} r={6.05} fill={colors.ink} />
        <Circle cx={76} cy={42} r={9} fill="#FFFFFF" />
        <Circle cx={76} cy={43.08} r={4.95} fill={colors.ink} />
        <Path
          d="M34 66Q42 58 50 66T66 66"
          fill="none"
          stroke={colors.ink}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
    </Svg>
  );
}
