import { Circle, G, Path } from 'react-native-svg';

/** Shapes only: place it inside an Svg. It fits the view box "-50 -50 100 100". */
export function Cheese() {
  return (
    <G>
      <Path d="M-40 2L30 -30Q42 -20 42 2Z" fill="#FFE27A" />
      <Path d="M-40 2H42V30H-40Z" fill="#FFC62B" />
      <Circle cx={-18} cy={17} r={7} fill="#E59B0C" />
      <Circle cx={12} cy={13} r={5} fill="#E59B0C" />
      <Circle cx={29} cy={21} r={5} fill="#E59B0C" />
    </G>
  );
}
