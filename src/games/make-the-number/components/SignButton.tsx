import type { ComponentRef, Ref } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Body } from '@/shared/components/AppText';
import { useFocusRing } from '@/shared/components/useFocusRing';

import type { Sign } from '../logic/puzzle.types';
import { makeTheNumberColors } from '../makeTheNumberColors';

type SignButtonProps = {
  ref?: Ref<ComponentRef<typeof View>>;
  sign: Sign;
  /** Read by screen readers, such as "Take back plus". */
  label: string;
  size: number;
  gap: number;
  /** Height that can be tapped, if it is more than the Sign itself. */
  tapHeight?: number;
  /** Missing when the Sign cannot be changed. */
  onPress?: () => void;
};

/** One Sign. Half of the gap on each side can be tapped too. */
export function SignButton({
  ref,
  sign,
  label,
  size,
  gap,
  tapHeight = size,
  onPress,
}: SignButtonProps) {
  const { isRingVisible, focusRingStyle, focusHandlers } = useFocusRing(true);
  const fontSize = size * 0.66;

  const circle = (
    <View style={[styles.circle, { width: size, height: size }, focusRingStyle]}>
      <Body
        weight="heavy"
        allowFontScaling={false}
        style={[styles.sign, { fontSize, lineHeight: size }]}
      >
        {sign}
      </Body>
    </View>
  );
  const cellStyle = [styles.cell, { height: tapHeight, paddingHorizontal: gap / 2 }];

  if (!onPress) {
    return (
      <View accessible role="img" aria-label={label} style={cellStyle}>
        {circle}
      </View>
    );
  }
  return (
    <Pressable
      ref={ref}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      {...focusHandlers}
      style={[styles.button, cellStyle, isRingVisible && styles.buttonInFront]}
    >
      {circle}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cell: { justifyContent: 'center' },
  // The ring is drawn around the Sign instead. Without a style, browsers add their own.
  button: { outlineStyle: 'solid', outlineWidth: 0 },
  // The ring is wider than the gap, so it must not go behind the next tile.
  buttonInFront: { zIndex: 1 },
  circle: {
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: makeTheNumberColors.sign,
  },
  sign: { userSelect: 'none' },
});
