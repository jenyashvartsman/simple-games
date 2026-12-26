import { StyleSheet, View } from 'react-native';

import { Heading } from '@/shared/components/AppText';

import { makeTheNumberColors } from '../makeTheNumberColors';

type NumberFaceProps = {
  number: number;
  tileSize: number;
  isSolved?: boolean;
};

/** What a Number tile looks like. Fills the space it is given. */
export function NumberFace({ number, tileSize, isSolved = false }: NumberFaceProps) {
  const edge = tileSize * 0.09;
  const borderRadius = tileSize * 0.22;
  const digitSize = tileSize * 0.52;

  return (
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
  );
}

const styles = StyleSheet.create({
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
