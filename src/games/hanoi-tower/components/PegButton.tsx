import type { ComponentRef, Ref } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { useFocusRing } from '@/shared/components/useFocusRing';

import { hanoiTowerColors } from '../hanoiTowerColors';
import { findPegCenter } from '../logic/findRingPlace';
import type { Peg } from '../logic/tower.types';

/** In percent of the Stand. */
const buttonWidth = 32;

/** How a Peg says that the picked up Ring can go there. */
export type PegLight = 'none' | 'soft' | 'bright';

type PegButtonProps = {
  ref?: Ref<ComponentRef<typeof View>>;
  peg: Peg;
  /** Such as "Peg 3, with the star, 2 rings". */
  label: string;
  light: PegLight;
  onPress: () => void;
};

/**
 * The space around a Peg, which can light up. It works by keyboard and screen reader; touches go
 * through it to the Stand.
 */
export function PegButton({ ref, peg, label, light, onPress }: PegButtonProps) {
  const { focusRingStyle, focusHandlers } = useFocusRing(true);

  return (
    <Pressable
      ref={ref}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      {...focusHandlers}
      style={[
        styles.button,
        { left: `${findPegCenter(peg) - buttonWidth / 2}%` },
        lightStyles[light],
        focusRingStyle,
        styles.ringOnEdge,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    top: '2.5%',
    width: `${buttonWidth}%`,
    height: '95%',
    borderRadius: 24,
    pointerEvents: 'none',
  },
  // Inside the button, because the Stand cuts off what is outside it.
  ringOnEdge: { outlineOffset: -4 },
});

const lightStyles = StyleSheet.create({
  none: {},
  soft: { backgroundColor: hanoiTowerColors.softPegLight },
  bright: { backgroundColor: hanoiTowerColors.brightPegLight },
});
