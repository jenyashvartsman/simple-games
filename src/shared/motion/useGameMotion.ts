import { useReducedMotion } from 'react-native-reanimated';

import { durations } from '../theme/theme';

type GameMotion = Record<keyof typeof durations, number>;

const instant: GameMotion = {
  press: 0,
  swap: 0,
  pickUp: 0,
  mouseStep: 0,
  ringSlide: 0,
  brickBreak: 0,
  shake: 0,
  reveal: 0,
  glow: 0,
  enter: 0,
};

/** Animation durations in ms. All are 0 when the device asks for reduced motion. */
export function useGameMotion(): GameMotion {
  return useReducedMotion() ? instant : durations;
}
