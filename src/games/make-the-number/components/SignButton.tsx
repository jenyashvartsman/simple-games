import type { ComponentRef, Ref } from 'react';
import { Pressable, StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Animated from 'react-native-reanimated';

import { useFocusRing } from '@/shared/components/useFocusRing';
import { grabCursor } from '@/shared/drag/dragCursor';
import { usePressFeedback } from '@/shared/motion/usePressFeedback';
import { colors } from '@/shared/theme/theme';

import type { Sign } from '../logic/puzzle.types';
import { SignFace } from './SignFace';

type SignButtonProps = {
  ref?: Ref<ComponentRef<typeof View>>;
  sign: Sign;
  /** Read by screen readers, such as "Take back plus". */
  label: string;
  size: number;
  gap: number;
  /** Height that can be tapped, if it is more than the Sign itself. */
  tapHeight?: number;
  /** Faded, because the finger drags it. */
  isDragged?: boolean;
  /** Whether what is dragged would take its Place. */
  isTarget?: boolean;
  /** Missing when the Sign cannot be changed. */
  onPress?: () => void;
  /** A finger touched it, and may start to drag. */
  onGrab?: (event: GestureResponderEvent) => boolean;
};

/** One Sign. Half of the gap on each side can be tapped too. */
export function SignButton({
  ref,
  sign,
  label,
  size,
  gap,
  tapHeight = size,
  isDragged = false,
  isTarget = false,
  onPress,
  onGrab,
}: SignButtonProps) {
  const { isRingVisible, focusRingStyle, focusHandlers } = useFocusRing(true);
  const { pressStyle, pressHandlers } = usePressFeedback();

  const circle = (
    <Animated.View
      style={[
        styles.circle,
        { width: size, height: size },
        focusRingStyle,
        pressStyle,
        isTarget && styles.target,
        isDragged && styles.ghost,
      ]}
    >
      <SignFace sign={sign} size={size} />
    </Animated.View>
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
      onStartShouldSetResponderCapture={onGrab}
      {...pressHandlers}
      {...focusHandlers}
      style={[
        styles.button,
        cellStyle,
        (isRingVisible || isTarget) && styles.buttonInFront,
        grabCursor,
      ]}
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
  circle: { borderRadius: 999 },
  ghost: { opacity: 0.35 },
  target: {
    outlineStyle: 'solid',
    outlineWidth: 5,
    outlineOffset: 0,
    outlineColor: colors.primary,
  },
});
