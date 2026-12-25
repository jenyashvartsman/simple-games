import type { ComponentRef, Ref } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { sheetSize } from '@/shared/art/sheetSize';
import { useFocusRing } from '@/shared/components/useFocusRing';

import type { Dot } from '../logic/dot.types';

/** Width on the Sheet. Small enough to keep the focus ring off the Number. */
const buttonWidth = 26;

type NextDotButtonProps = {
  ref?: Ref<ComponentRef<typeof View>>;
  nextDot: Dot;
  /** Such as "Dot 5 of 20". */
  label: string;
  sheetWidth: number;
  onJoin: () => void;
};

/** Joins the Next Dot by keyboard or screen reader. Touches go through it to the Sheet. */
export function NextDotButton({
  ref,
  nextDot: [x, y],
  label,
  sheetWidth,
  onJoin,
}: NextDotButtonProps) {
  const { focusRingStyle, focusHandlers } = useFocusRing();
  const scale = sheetWidth / sheetSize;
  const width = buttonWidth * scale;

  return (
    <Pressable
      ref={ref}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onJoin}
      {...focusHandlers}
      style={[
        styles.button,
        {
          left: x * scale - width / 2,
          top: y * scale - width / 2,
          width,
          height: width,
          borderRadius: width / 2,
        },
        focusRingStyle,
        styles.ringOnEdge,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  button: { position: 'absolute', pointerEvents: 'none' },
  // Inside the button, so the ring stays close to the Dot.
  ringOnEdge: { outlineOffset: -4 },
});
