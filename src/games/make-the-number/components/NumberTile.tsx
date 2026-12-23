import type { ComponentRef, Ref } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Heading } from '@/shared/components/AppText';
import { useFocusRing } from '@/shared/components/useFocusRing';

import { makeTheNumberColors } from '../makeTheNumberColors';

type NumberTileProps = {
  ref?: Ref<ComponentRef<typeof View>>;
  number: number;
  /** Read by screen readers, such as "Take back 3". */
  label: string;
  isSolved?: boolean;
  tileSize: number;
  gap: number;
  rowGap: number;
  onPress: () => void;
};

/** One Number. Half of the gap on each side can be tapped too. */
export function NumberTile({
  ref,
  number,
  label,
  isSolved = false,
  tileSize,
  gap,
  rowGap,
  onPress,
}: NumberTileProps) {
  const { isRingVisible, focusRingStyle, focusHandlers } = useFocusRing(true);
  const edge = tileSize * 0.09;
  const borderRadius = tileSize * 0.22;
  const digitSize = tileSize * 0.52;

  const tile = (
    <View style={[{ width: tileSize, height: tileSize, borderRadius }, focusRingStyle]}>
      <View style={[styles.edge, isSolved && styles.edgeSolved, { borderRadius }]}>
        <View
          style={[
            styles.face,
            isSolved && styles.faceSolved,
            { top: -edge, bottom: edge, borderRadius },
          ]}
        />
        <Heading
          accessibilityRole="none"
          allowFontScaling={false}
          style={[
            styles.digits,
            { fontSize: digitSize, lineHeight: digitSize, paddingTop: tileSize * 0.06 },
          ]}
        >
          {number}
        </Heading>
      </View>
    </View>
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
      {...focusHandlers}
      style={[styles.button, cellStyle, isRingVisible && styles.buttonInFront]}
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
  edge: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: makeTheNumberColors.numberTileEdge,
  },
  edgeSolved: { backgroundColor: makeTheNumberColors.solvedTileEdge },
  face: {
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: makeTheNumberColors.numberTile,
  },
  faceSolved: { backgroundColor: makeTheNumberColors.solvedTile },
  digits: { userSelect: 'none' },
});
