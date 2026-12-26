import { StyleSheet, View } from 'react-native';

import { Heading } from '@/shared/components/AppText';

import type { Letter } from '../logic/word.types';
import { wordMixColors } from '../wordMixColors';

type LetterFaceProps = {
  letter: Letter;
  tileWidth: number;
  letterSize: number;
  isSolved?: boolean;
};

/** What a Letter tile looks like. Fills the space it is given. */
export function LetterFace({ letter, tileWidth, letterSize, isSolved = false }: LetterFaceProps) {
  const edge = tileWidth * 0.09;
  const borderRadius = tileWidth * 0.22;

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
          styles.letter,
          { fontSize: letterSize, lineHeight: letterSize, paddingTop: tileWidth * 0.06 },
        ]}
      >
        {letter}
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
    backgroundColor: wordMixColors.letterTileEdge,
  },
  edgeSolved: { backgroundColor: wordMixColors.solvedTileEdge },
  face: { position: 'absolute', left: 0, right: 0, backgroundColor: wordMixColors.letterTile },
  faceSolved: { backgroundColor: wordMixColors.solvedTile },
  letter: { userSelect: 'none' },
});
