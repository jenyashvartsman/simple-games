import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { GameTopBar } from '@/shared/components/GameTopBar';
import { DraggedItem } from '@/shared/drag/DraggedItem';
import { grabbingCursor } from '@/shared/drag/dragCursor';
import { findCenter } from '@/shared/drag/findCenter';
import { findClosest, type ScreenPoint } from '@/shared/drag/findClosest';
import { useDrag } from '@/shared/drag/useDrag';
import { useGameMotion } from '@/shared/motion/useGameMotion';

import type { PlayProps } from '../../game.types';
import { useWordMixSession } from '../state/useWordMixSession';
import { wordMixColors } from '../wordMixColors';
import { findWordList } from '../wordMixLevels';
import { wordMixText } from '../wordMixText';
import { LetterFace } from './LetterFace';
import { LetterMix } from './LetterMix';
import { PlayingPanel } from './PlayingPanel';
import { SolvedPanel } from './SolvedPanel';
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
  const { isRoomy, wordGap, panelGap, tile, message, topBarPadding, contentPadding } =
    useWordMixLayout(mixedWord.word.length);
  const { wordRow, keepMixButton, keepPlaceButton, beforeMove } = useLetterFocus(
    mixedWord,
    isSolved,
  );
  const [isLetterHeld, setIsLetterHeld] = useState(false);
  const { enter } = useGameMotion();
  const scrollArea = useRef<ComponentRef<typeof ScrollView>>(null);

  const { tileWidth, tileGap, letterSize } = tile;
  const findPlaceAt = (letterCenter: ScreenPoint): number | null => {
    if (!wordRow.current) return null;
    const row = findCenter(wordRow.current);
    const { places } = mixedWord;
    const placeCenters = places.map((_, placeIndex) => ({
      x: row.x + (placeIndex - (places.length - 1) / 2) * (tileWidth + tileGap),
      y: row.y,
    }));
    return findClosest(letterCenter, placeCenters, tileWidth);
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

  // On a very short screen the Next button is below the Word, so bring it into view.
  useEffect(() => {
    const animated = enter > 0;
    if (isSolved) scrollArea.current?.scrollToEnd({ animated });
    else scrollArea.current?.scrollTo({ y: 0, animated });
  }, [isSolved, enter]);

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

  return (
    <View {...dragArea} style={[styles.playArea, drag && grabbingCursor]}>
      <View style={topBarPadding}>
        <GameTopBar
          status={level.name}
          isPlain
          count={{
            text: wordMixText.play.wordCount(wordNumber, wordCount),
            label: wordMixText.play.wordCountLabel(wordNumber, wordCount),
          }}
          onStop={onStop}
        />
      </View>
      <ScrollView
        ref={scrollArea}
        alwaysBounceVertical={false}
        scrollEnabled={!isLetterHeld}
        contentContainerStyle={[styles.content, contentPadding]}
      >
        <WordPlaces
          ref={wordRow}
          mixedWord={mixedWord}
          isSolved={isSolved}
          isWrong={isWrong}
          tile={tile}
          draggedLetter={draggedLetter}
          targetPlace={drag ? drag.target : null}
          onPlaceButton={keepPlaceButton}
          onTakeBack={takeBack}
          onGrab={grab}
        />
        {!isSolved && (
          <View style={{ marginTop: wordGap }}>
            <LetterMix
              mixedWord={mixedWord}
              tile={tile}
              draggedLetter={draggedLetter}
              onMixButton={keepMixButton}
              onPlace={place}
              onGrab={grab}
            />
          </View>
        )}
        <View
          accessibilityLiveRegion="polite"
          style={[styles.panel, { marginTop: isSolved ? wordGap : panelGap }]}
        >
          {isSolved ? (
            <SolvedPanel
              isFinished={isFinished}
              isRoomy={isRoomy}
              nextLevel={nextLevel}
              onNextWord={openNextWord}
              onNextLevel={onNextLevel}
              onAllGames={onAllGames}
              onPlayAgain={openNewWords}
            />
          ) : (
            <PlayingPanel isWrong={isWrong} gap={panelGap} message={message} onHint={hint} />
          )}
        </View>
      </ScrollView>
      {drag && (
        <DraggedItem center={drag.centerInArea} size={tileWidth} borderRadius={tileWidth * 0.22}>
          <LetterFace
            letter={mixedWord.mix[drag.item]}
            tileWidth={tileWidth}
            letterSize={letterSize}
          />
        </DraggedItem>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  playArea: { flex: 1, backgroundColor: wordMixColors.background },
  content: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  panel: { alignSelf: 'stretch' },
});
