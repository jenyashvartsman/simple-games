import type { ComponentRef, Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useFocusRing } from '@/shared/components/useFocusRing';
import { useShake } from '@/shared/motion/useShake';

import type { MixedWord } from '../logic/word.types';
import { wordMixColors } from '../wordMixColors';
import { wordMixText } from '../wordMixText';
import { LetterTile } from './LetterTile';
import type { TileLayout } from './useWordMixLayout';

type WordPlacesProps = {
  ref: Ref<ComponentRef<typeof View>>;
  mixedWord: MixedWord;
  isSolved: boolean;
  isWrong: boolean;
  tile: TileLayout;
  /** Called with the button over each filled Place, or null once it is gone. */
  onPlaceButton: (placeIndex: number, button: ComponentRef<typeof View> | null) => void;
  onTakeBack: (placeIndex: number) => void;
};

/** The row of Places. It shakes when they are all full but the Word is wrong. */
export function WordPlaces({
  ref,
  mixedWord,
  isSolved,
  isWrong,
  tile,
  onPlaceButton,
  onTakeBack,
}: WordPlacesProps) {
  const { word, mix, places } = mixedWord;
  const { tileWidth, tileGap } = tile;
  const { yourWord, solvedWord, takeBack } = wordMixText.play;
  const { focusRingStyle, focusHandlers } = useFocusRing(true);

  const shakeStyle = useShake(isWrong);

  return (
    <Animated.View style={shakeStyle}>
      <View
        ref={ref}
        // One element once solved, so phones read the Word and not its Letters.
        accessible={isSolved}
        role={isSolved ? 'img' : 'group'}
        aria-label={isSolved ? solvedWord(word.toLowerCase()) : yourWord}
        tabIndex={-1}
        // Only for the row itself: the Letters inside it have their own ring.
        onFocus={(event) => event.target === event.currentTarget && focusHandlers.onFocus(event)}
        onBlur={focusHandlers.onBlur}
        style={[styles.row, { borderRadius: tileWidth * 0.22 }, focusRingStyle]}
      >
        {places.map((place, placeIndex) =>
          place === null ? (
            <View
              key={placeIndex}
              style={[
                styles.emptyPlace,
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
              key={placeIndex}
              ref={(button) => onPlaceButton(placeIndex, button)}
              letter={mix[place]}
              label={takeBack(mix[place])}
              isSolved={isSolved}
              {...tile}
              onPress={() => onTakeBack(placeIndex)}
            />
          ),
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  emptyPlace: {
    borderWidth: 4,
    borderStyle: 'dashed',
    borderColor: wordMixColors.placeOutline,
    backgroundColor: wordMixColors.place,
  },
});
