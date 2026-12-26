import type { ComponentRef, Ref } from 'react';
import { Pressable, StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Animated from 'react-native-reanimated';

import { useFocusRing } from '@/shared/components/useFocusRing';
import { grabCursor } from '@/shared/drag/dragCursor';
import { usePressFeedback } from '@/shared/motion/usePressFeedback';
import { colors } from '@/shared/theme/theme';

import type { Letter } from '../logic/word.types';
import { LetterFace } from './LetterFace';
import type { TileLayout } from './useWordMixLayout';

type LetterTileProps = TileLayout & {
  ref?: Ref<ComponentRef<typeof View>>;
  letter: Letter;
  /** Between rows, if there are more than one. */
  rowGap?: number;
  /** Read by screen readers, such as "Take back F". */
  label: string;
  isSolved?: boolean;
  /** Faded, because the finger drags it. */
  isDragged?: boolean;
  /** Whether a dragged Letter would take its Place. */
  isTarget?: boolean;
  onPress: () => void;
  /** A finger touched it, and may start to drag. */
  onGrab?: (event: GestureResponderEvent) => boolean;
};

/** One Letter. Half of the gap on each side can be tapped too. */
export function LetterTile({
  ref,
  letter,
  label,
  isSolved = false,
  isDragged = false,
  isTarget = false,
  tileWidth,
  tileGap,
  letterSize,
  rowGap = 0,
  onPress,
  onGrab,
}: LetterTileProps) {
  const { isRingVisible, focusRingStyle, focusHandlers } = useFocusRing(true);
  const { pressStyle, pressHandlers } = usePressFeedback();
  const borderRadius = tileWidth * 0.22;

  const tile = (
    <Animated.View
      style={[
        { width: tileWidth, height: tileWidth, borderRadius },
        focusRingStyle,
        pressStyle,
        isTarget && styles.target,
        isDragged && styles.ghost,
      ]}
    >
      <LetterFace
        letter={letter}
        tileWidth={tileWidth}
        letterSize={letterSize}
        isSolved={isSolved}
      />
    </Animated.View>
  );
  const cellStyle = { paddingHorizontal: tileGap / 2, paddingVertical: rowGap / 2 };

  // The label of the whole row says the solved Word, so its Letters are not read out again.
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
