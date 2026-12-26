import type { ComponentRef } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';

import type { MixedWord } from '../logic/word.types';
import { wordMixColors } from '../wordMixColors';
import { wordMixText } from '../wordMixText';
import { LetterTile } from './LetterTile';
import type { TileLayout } from './useWordMixLayout';

type LetterMixProps = {
  mixedWord: MixedWord;
  tile: TileLayout;
  /** The Letter the finger drags, by its position in the Mix. */
  draggedLetter: number | null;
  /** Called with the button of each Letter in the Mix, or null once it is gone. */
  onMixButton: (mixPosition: number, button: ComponentRef<typeof View> | null) => void;
  onPlace: (mixPosition: number) => void;
  onGrab: (mixPosition: number, event: GestureResponderEvent) => boolean;
};

/** The mixed-up Letters. One that is in a Place leaves a faded gap. */
export function LetterMix({
  mixedWord,
  tile,
  draggedLetter,
  onMixButton,
  onPlace,
  onGrab,
}: LetterMixProps) {
  const { mix, places } = mixedWord;
  const { tileWidth, tileGap } = tile;

  return (
    <View role="group" aria-label={wordMixText.play.mix} style={styles.row}>
      {mix.map((letter, mixPosition) =>
        places.includes(mixPosition) ? (
          <View
            key={mixPosition}
            style={[
              styles.usedGap,
              {
                width: tileWidth,
                height: tileWidth,
                borderRadius: tileWidth * 0.22,
                marginHorizontal: tileGap / 2,
              },
            ]}
          />
        ) : (
          <LetterTile
            key={mixPosition}
            ref={(button) => onMixButton(mixPosition, button)}
            letter={letter}
            label={wordMixText.play.letter(letter)}
            {...tile}
            isDragged={mixPosition === draggedLetter}
            onPress={() => onPlace(mixPosition)}
            onGrab={(event) => onGrab(mixPosition, event)}
          />
        ),
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  usedGap: { backgroundColor: wordMixColors.place, opacity: 0.35 },
});
