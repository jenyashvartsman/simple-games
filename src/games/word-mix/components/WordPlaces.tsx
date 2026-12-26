import type { ComponentRef, Ref } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Animated from 'react-native-reanimated';

import { useFocusRing } from '@/shared/components/useFocusRing';
import { useShake } from '@/shared/motion/useShake';
import { colors } from '@/shared/theme/theme';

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
  /** The Letter the finger drags, by its position in the Mix. */
  draggedLetter: number | null;
  /** The Place it would go into. */
  targetPlace: number | null;
  /** Called with the button over each filled Place, or null once it is gone. */
  onPlaceButton: (placeIndex: number, button: ComponentRef<typeof View> | null) => void;
  onTakeBack: (placeIndex: number) => void;
  onGrab: (mixPosition: number, event: GestureResponderEvent) => boolean;
};

/** The row of Places. It shakes when they are all full but the Word is wrong. */
export function WordPlaces({
  ref,
  mixedWord,
  isSolved,
  isWrong,
  tile,
  draggedLetter,
  targetPlace,
  onPlaceButton,
  onTakeBack,
  onGrab,
}: WordPlacesProps) {
  const { word, mix, places } = mixedWord;
  const { tileWidth, tileGap } = tile;
  const { yourWord, solvedWord, takeBack } = wordMixText.play;
  const { focusRingStyle, focusHandlers } = useFocusRing(true);

  const shakeStyle = useShake(isWrong, places);

  return (
    <Animated.View style={[styles.place, shakeStyle]}>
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
                placeIndex === targetPlace && styles.targetPlace,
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
              isDragged={place === draggedLetter}
              isTarget={placeIndex === targetPlace}
              onPress={() => onTakeBack(placeIndex)}
              onGrab={(event) => onGrab(place, event)}
            />
          ),
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  place: { alignSelf: 'center' },
  row: { flexDirection: 'row' },
  emptyPlace: {
    borderWidth: 4,
    borderStyle: 'dashed',
    borderColor: wordMixColors.placeOutline,
    backgroundColor: wordMixColors.place,
  },
  targetPlace: { borderStyle: 'solid', borderColor: colors.primary },
});
