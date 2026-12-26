import type { ComponentRef, Ref } from 'react';
import { Pressable, StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Animated from 'react-native-reanimated';

import { useFocusRing } from '@/shared/components/useFocusRing';
import { grabCursor } from '@/shared/drag/dragCursor';
import { usePressFeedback } from '@/shared/motion/usePressFeedback';
import { colors } from '@/shared/theme/theme';

import { NumberFace } from './NumberFace';

type NumberTileProps = {
  ref?: Ref<ComponentRef<typeof View>>;
  number: number;
  /** Read by screen readers, such as "Take back 3". */
  label: string;
  isSolved?: boolean;
  /** Faded, because the finger drags it. */
  isDragged?: boolean;
  /** Whether what is dragged would take its Place. */
  isTarget?: boolean;
  tileSize: number;
  gap: number;
  rowGap: number;
  onPress: () => void;
  /** A finger touched it, and may start to drag. */
  onGrab?: (event: GestureResponderEvent) => boolean;
};

/** One Number. Half of the gap on each side can be tapped too. */
export function NumberTile({
  ref,
  number,
  label,
  isSolved = false,
  isDragged = false,
  isTarget = false,
  tileSize,
  gap,
  rowGap,
  onPress,
  onGrab,
}: NumberTileProps) {
  const { isRingVisible, focusRingStyle, focusHandlers } = useFocusRing(true);
  const { pressStyle, pressHandlers } = usePressFeedback();
  const borderRadius = tileSize * 0.22;

  const tile = (
    <Animated.View
      style={[
        { width: tileSize, height: tileSize, borderRadius },
        focusRingStyle,
        pressStyle,
        isTarget && styles.target,
        isDragged && styles.ghost,
      ]}
    >
      <NumberFace number={number} tileSize={tileSize} isSolved={isSolved} />
    </Animated.View>
  );
  const cellStyle = { paddingHorizontal: gap / 2, paddingVertical: rowGap / 2 };

  // The label of the whole row says the solved Answer, so its Numbers are not read out again.
  if (isSolved) {
    return (
      <View aria-hidden style={cellStyle}>
        {tile}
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
      {tile}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // The ring is drawn around the tile instead. Without a style, browsers add their own.
  button: { outlineStyle: 'solid', outlineWidth: 0 },
  // The ring is wider than the gap, so it must not go behind the next tile.
  buttonInFront: { zIndex: 1 },
  ghost: { opacity: 0.35 },
  target: {
    outlineStyle: 'solid',
    outlineWidth: 5,
    outlineOffset: 0,
    outlineColor: colors.primary,
  },
});
