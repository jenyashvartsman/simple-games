import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, View } from 'react-native';

import { HintIcon } from '@/shared/components/icons/HintIcon';
import { RoundIconButton } from '@/shared/components/RoundIconButton';
import { DraggedItem } from '@/shared/drag/DraggedItem';
import { grabbingCursor } from '@/shared/drag/dragCursor';
import { findCenter } from '@/shared/drag/findCenter';
import { findClosest, type ScreenPoint } from '@/shared/drag/findClosest';
import { useDrag } from '@/shared/drag/useDrag';
import { CenteredMessage } from '@/shared/game-layout/CenteredMessage';
import { EndButtons } from '@/shared/game-layout/EndButtons';
import { StackedGameLayout } from '@/shared/game-layout/StackedGameLayout';

import type { PlayProps } from '../../game.types';
import { useWordMixSession } from '../state/useWordMixSession';
import { wordMixColors } from '../wordMixColors';
import { findWordList } from '../wordMixLevels';
import { wordMixText } from '../wordMixText';
import { LetterFace } from './LetterFace';
import { LetterMix } from './LetterMix';
import { useLetterFocus } from './useLetterFocus';
import { useWordMixLayout } from './useWordMixLayout';
import { WordPlaces } from './WordPlaces';

export function WordMixPlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const {
    mixedWord,
    wordNumber,
    wordCount,
    isSolved,
    isWrong,
    isFinished,
    placeLetter,
    takeBackLetter,
    dropLetter,
    giveHint,
    nextWord,
    playAgain,
  } = useWordMixSession(findWordList(level), onFinish);
  const { layout, partGap, places, mix, message, title } = useWordMixLayout(mixedWord.word.length);
  const { wordRow, keepMixButton, keepPlaceButton, beforeMove } = useLetterFocus(
    mixedWord,
    isSolved,
  );
  const [isLetterHeld, setIsLetterHeld] = useState(false);
  const findPlaceAt = (letterCenter: ScreenPoint): number | null => {
    if (!wordRow.current) return null;
    const row = findCenter(wordRow.current);
    const { word } = mixedWord;
    const placeCenters = Array.from(word, (_, placeIndex) => ({
      x: row.x + (placeIndex - (word.length - 1) / 2) * (places.tileWidth + places.tileGap),
      y: row.y,
    }));
    // As soon as a Letter from the Mix touches a Place.
    return findClosest(letterCenter, placeCenters, (places.tileWidth + mix.tileWidth) / 2);
  };
  // What is dragged is a Letter, by its position in the Mix, and its target is a Place.
  const { drag, grab, dragArea } = useDrag<number, number>({
    canDrag: !isSolved,
    findTarget: ({ center }) => findPlaceAt(center),
    onDrop: dropLetter,
    onHold: setIsLetterHeld,
  });
  const draggedLetter = drag ? drag.item : null;

  // Android and browsers announce the live region below; iPhones have no live regions.
  useEffect(() => {
    if (Platform.OS !== 'ios' || !(isSolved || isWrong)) return;
    AccessibilityInfo.announceForAccessibilityWithOptions(
      isSolved ? wordMixText.solved.title : wordMixText.play.notQuite,
      { queue: true },
    );
  }, [isSolved, isWrong]);

  const place = (mixPosition: number) => {
    beforeMove({ type: 'placed', mixPosition });
    placeLetter(mixPosition);
  };
  const takeBack = (placeIndex: number) => {
    const mixPosition = mixedWord.places[placeIndex];
    if (mixPosition !== null) beforeMove({ type: 'takenBack', mixPosition });
    takeBackLetter(placeIndex);
  };
  const hint = () => {
    beforeMove({ type: 'hinted' });
    giveHint();
  };
  const openNextWord = () => {
    beforeMove({ type: 'newWord' });
    nextWord();
  };
  const openNewWords = () => {
    beforeMove({ type: 'newWord' });
    playAgain();
  };

  // As big as where it was picked up. Over a Place it is as big as that, so it does not hide it.
  const isLikePlace =
    drag !== null && (drag.target !== null || mixedWord.places.includes(drag.item));
  const draggedTile = isLikePlace ? places : mix;

  const { play, solved } = wordMixText;
  const findNextButton = () => {
    if (!isFinished) return { nextLabel: solved.nextWord, onNext: openNextWord };
    if (!nextLevel) return { nextLabel: solved.allGames, onNext: onAllGames };
    return { nextLabel: solved.nextLevel(nextLevel.name), onNext: onNextLevel };
  };

  return (
    <View {...dragArea} style={[styles.playArea, drag && grabbingCursor]}>
      <StackedGameLayout
        layout={layout}
        backgroundColor={wordMixColors.background}
        topBar={{
          status: level.name,
          count: {
            text: play.wordCount(wordNumber, wordCount),
            label: play.wordCountLabel(wordNumber, wordCount),
          },
          actions: isSolved
            ? []
            : [
                <RoundIconButton
                  key="hint"
                  label={play.hint}
                  icon={<HintIcon />}
                  onPress={hint}
                  onDark
                  backgroundColor={wordMixColors.place}
                />,
              ],
          onStop,
        }}
        gap={partGap}
        isTouched={isLetterHeld}
      >
        <WordPlaces
          ref={wordRow}
          mixedWord={mixedWord}
          isSolved={isSolved}
          isWrong={isWrong}
          tile={places}
          draggedLetter={draggedLetter}
          targetPlace={drag ? drag.target : null}
          onPlaceButton={keepPlaceButton}
          onTakeBack={takeBack}
          onGrab={grab}
        />
        {!isSolved && (
          <LetterMix
            mixedWord={mixedWord}
            mixLayout={mix}
            draggedLetter={draggedLetter}
            onMixButton={keepMixButton}
            onPlace={place}
            onGrab={grab}
          />
        )}
        <View accessibilityLiveRegion="polite">
          {isSolved ? (
            <CenteredMessage text={solved.title} isCheer {...title} />
          ) : (
            <CenteredMessage text={isWrong ? play.notQuite : play.putInOrder} {...message} />
          )}
        </View>
        {isSolved && (
          <View style={styles.buttons}>
            <EndButtons
              layout={layout}
              {...findNextButton()}
              againLabel={solved.playAgain}
              onAgain={isFinished ? openNewWords : undefined}
              isInRow={layout.isWide && layout.isShort}
              isLarge
            />
          </View>
        )}
      </StackedGameLayout>
      {drag && (
        <DraggedItem
          center={drag.centerInArea}
          size={draggedTile.tileWidth}
          borderRadius={draggedTile.tileWidth * 0.22}
        >
          <LetterFace
            letter={mixedWord.mix[drag.item]}
            tileWidth={draggedTile.tileWidth}
            letterSize={draggedTile.letterSize}
          />
        </DraggedItem>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  playArea: { flex: 1 },
  buttons: { width: '100%', maxWidth: 520, alignSelf: 'center' },
});
