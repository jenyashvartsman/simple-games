import type { ComponentRef } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';

import type { MixedWord } from '../logic/word.types';
import { wordMixColors } from '../wordMixColors';
import { wordMixText } from '../wordMixText';
import { LetterTile } from './LetterTile';
import type { MixLayout } from './useWordMixLayout';

type LetterMixProps = {
  mixedWord: MixedWord;
  mixLayout: MixLayout;
  /** The Letter the finger drags, by its position in the Mix. */
  draggedLetter: number | null;
  /** Called with the button of each Letter in the Mix, or null once it is gone. */
  onMixButton: (mixPosition: number, button: ComponentRef<typeof View> | null) => void;
  onPlace: (mixPosition: number) => void;
  onGrab: (mixPosition: number, event: GestureResponderEvent) => boolean;
};

/** The mixed-up Letters, in rows on tall windows. One that is in a Place leaves a faded gap. */
export function LetterMix({
  mixedWord,
  mixLayout,
  draggedLetter,
  onMixButton,
  onPlace,
  onGrab,
}: LetterMixProps) {
  const { mix, places } = mixedWord;
  const { lettersPerRow, ...tile } = mixLayout;
  const { tileWidth, tileGap } = tile;

  const rows = Array.from({ length: Math.ceil(mix.length / lettersPerRow) }, (_, row) =>
    mix
      .map((_letter, mixPosition) => mixPosition)
      .slice(row * lettersPerRow, (row + 1) * lettersPerRow),
  );

  return (
    <View role="group" aria-label={wordMixText.play.mix} style={{ marginVertical: -tileGap / 2 }}>
      {rows.map((row) => (
        <View key={row[0]} style={styles.row}>
          {row.map((mixPosition) =>
            places.includes(mixPosition) ? (
              <View
                key={mixPosition}
                style={[
                  styles.usedGap,
                  {
                    width: tileWidth,
                    height: tileWidth,
                    borderRadius: tileWidth * 0.22,
                    margin: tileGap / 2,
                  },
                ]}
              />
            ) : (
              <LetterTile
                key={mixPosition}
                ref={(button) => onMixButton(mixPosition, button)}
                letter={mix[mixPosition]}
                label={wordMixText.play.letter(mix[mixPosition])}
                {...tile}
                rowGap={tileGap}
                isDragged={mixPosition === draggedLetter}
                onPress={() => onPlace(mixPosition)}
                onGrab={(event) => onGrab(mixPosition, event)}
              />
            ),
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center' },
  usedGap: { backgroundColor: wordMixColors.place, opacity: 0.35 },
});
