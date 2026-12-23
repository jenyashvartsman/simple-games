import type { ComponentRef, Ref } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Heading } from '@/shared/components/AppText';
import { useFocusRing } from '@/shared/components/useFocusRing';

import type { Letter } from '../logic/word.types';
import { wordMixColors } from '../wordMixColors';
import type { TileLayout } from './useWordMixLayout';

type LetterTileProps = TileLayout & {
  ref?: Ref<ComponentRef<typeof View>>;
  letter: Letter;
  /** Read by screen readers, such as "Take back F". */
  label: string;
  isSolved?: boolean;
  onPress: () => void;
};

/** One Letter. Half of the gap on each side can be tapped too. */
export function LetterTile({
  ref,
  letter,
  label,
  isSolved = false,
  tileWidth,
  tileGap,
  letterSize,
  onPress,
}: LetterTileProps) {
  const { isRingVisible, focusRingStyle, focusHandlers } = useFocusRing(true);
  const edge = tileWidth * 0.09;
  const borderRadius = tileWidth * 0.22;

  const tile = (
    <View style={[{ width: tileWidth, height: tileWidth, borderRadius }, focusRingStyle]}>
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
            styles.letter,
            { fontSize: letterSize, lineHeight: letterSize, paddingTop: tileWidth * 0.06 },
          ]}
        >
          {letter}
        </Heading>
      </View>
    </View>
  );
  const cellStyle = { paddingHorizontal: tileGap / 2 };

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
    backgroundColor: wordMixColors.letterTileEdge,
  },
  edgeSolved: { backgroundColor: wordMixColors.solvedTileEdge },
  face: { position: 'absolute', left: 0, right: 0, backgroundColor: wordMixColors.letterTile },
  faceSolved: { backgroundColor: wordMixColors.solvedTile },
  letter: { userSelect: 'none' },
});
