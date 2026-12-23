import type { ComponentRef, Ref } from 'react';
import { Pressable, StyleSheet, type View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors } from '@/shared/theme/theme';

import type { Direction } from '../logic/maze.types';

const arrowTurns: Record<Direction, string> = {
  up: '0deg',
  right: '90deg',
  down: '180deg',
  left: '270deg',
};

type StepButtonProps = {
  ref: Ref<ComponentRef<typeof View>>;
  direction: Direction;
  label: string;
  /** Counted from 0. */
  row: number;
  column: number;
  squareWidth: number;
  hasArrow: boolean;
  /** `isByKeyboard` is true when the button was showing its focus ring. */
  onStep: (direction: Direction, isByKeyboard: boolean) => void;
};

/** Covers a Square next to the Mouse. The arrow shows a way that has not been visited. */
export function StepButton({
  ref,
  direction,
  label,
  row,
  column,
  squareWidth,
  hasArrow,
  onStep,
}: StepButtonProps) {
  const { isRingVisible, focusRingStyle, focusHandlers } = useFocusRing(true);

  return (
    <Pressable
      ref={ref}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => onStep(direction, isRingVisible)}
      {...focusHandlers}
      style={[
        styles.button,
        {
          top: row * squareWidth,
          left: column * squareWidth,
          width: squareWidth,
          height: squareWidth,
          borderRadius: squareWidth * 0.22,
        },
        focusRingStyle,
        // Stays inside the Square, where the path is.
        isRingVisible && styles.ringInside,
      ]}
    >
      {hasArrow && (
        <Svg
          aria-hidden
          width={squareWidth * 0.56}
          height={squareWidth * 0.56}
          viewBox="0 0 24 24"
          style={{ transform: [{ rotate: arrowTurns[direction] }] }}
        >
          <Path
            d="M5 15L12 8L19 15"
            fill="none"
            stroke={colors.ink}
            strokeWidth={4.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  ringInside: { outlineOffset: 0 },
});
