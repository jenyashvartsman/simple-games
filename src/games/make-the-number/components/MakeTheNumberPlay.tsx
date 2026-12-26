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
import type { DraggedPiece, Sign } from '../logic/puzzle.types';
import { workLeftToRight } from '../logic/workLeftToRight';
import { workOut } from '../logic/workOut';
import { makeTheNumberColors } from '../makeTheNumberColors';
import { findPuzzleRules } from '../makeTheNumberLevels';
import { makeTheNumberText } from '../makeTheNumberText';
import { useMakeTheNumberSession } from '../state/useMakeTheNumberSession';
import { AnswerRow } from './AnswerRow';
import { NumberFace } from './NumberFace';
import { NumberTiles } from './NumberTiles';
import { PlayingPanel } from './PlayingPanel';
import { SignButtons } from './SignButtons';
import { SignFace } from './SignFace';
import { SolvedPanel } from './SolvedPanel';
import { Target } from './Target';
import { useAnswerFocus } from './useAnswerFocus';
import { useMakeTheNumberLayout } from './useMakeTheNumberLayout';

export function MakeTheNumberPlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const puzzleRules = findPuzzleRules(level);
  const session = useMakeTheNumberSession(puzzleRules, onFinish);
  const { puzzle, puzzleNumber, puzzleCount, isSolved, wrongAnswer, isFinished } = session;
  const { target, answer, signs } = puzzle;
  const screen = useMakeTheNumberLayout(puzzleRules);
  const { isRoomy, isSideBySide, sideWidth } = screen;
  const { answerRow, keepPickButton, beforeMove } = useAnswerFocus(puzzle, isSolved);
  const [isPieceHeld, setIsPieceHeld] = useState(false);
  const placeViews = useRef({
    number: new Map<number, ComponentRef<typeof View>>(),
    sign: new Map<number, ComponentRef<typeof View>>(),
  });
  const { enter } = useGameMotion();
  const scrollArea = useRef<ComponentRef<typeof ScrollView>>(null);

  const text = makeTheNumberText.play;
  const message = wrongAnswer
    ? text.notYet(workOut(wrongAnswer), workLeftToRight(wrongAnswer))
    : text.dragOrTap(puzzleRules);
  const solvedTitle = makeTheNumberText.solved.title(target);

  const keepPlaceView = (
    type: DraggedPiece['type'],
    index: number,
    place: ComponentRef<typeof View> | null,
  ) => {
    if (place) placeViews.current[type].set(index, place);
    else placeViews.current[type].delete(index);
  };
  const findPlaceAt = (piece: DraggedPiece, center: ScreenPoint): number | null => {
    const places = [...placeViews.current[piece.type]];
    const closest = findClosest(
      center,
      places.map(([, place]) => findCenter(place)),
      screen.answer.tileSize,
    );
    return closest === null ? null : places[closest][0];
  };
  const { drag, grab, dragArea } = useDrag<DraggedPiece, number>({
    canDrag: !isSolved,
    findTarget: ({ item: piece, center }) => findPlaceAt(piece, center),
    onDrop: session.dropPiece,
    onHold: setIsPieceHeld,
  });
  const draggedPiece = drag ? drag.item : null;

  // Android and browsers announce the live region below; iPhones have no live regions.
  const news = isSolved ? solvedTitle : wrongAnswer && message;
  useEffect(() => {
    if (Platform.OS !== 'ios' || !news) return;
    AccessibilityInfo.announceForAccessibilityWithOptions(news, { queue: true });
  }, [news]);

  // On a very short screen the Next button can be below the Answer, so bring it into view.
  useEffect(() => {
    const animated = enter > 0;
    if (isSolved) scrollArea.current?.scrollToEnd({ animated });
    else scrollArea.current?.scrollTo({ y: 0, animated });
  }, [isSolved, enter]);

  const placeNumber = (number: number) => {
    // With no empty Place nothing changes, so focus stays too.
    if (answer.numbers.includes(null)) beforeMove({ type: 'placedNumber', number });
    session.placeNumber(number);
  };
  const placeSign = (sign: Sign) => {
    if (answer.signs.includes(null)) beforeMove({ type: 'other' });
    session.placeSign(sign);
  };
  const takeBackNumber = (numberIndex: number) => {
    const number = answer.numbers[numberIndex];
    if (number !== null) beforeMove({ type: 'takenBack', numberOrSign: number });
    session.takeBackNumber(numberIndex);
  };
  const takeBackSign = (signIndex: number) => {
    const sign = answer.signs[signIndex];
    if (sign !== null) beforeMove({ type: 'takenBack', numberOrSign: sign });
    session.takeBackSign(signIndex);
  };
  const giveHint = () => {
    beforeMove({ type: 'other' });
    session.giveHint();
  };
  const openNextPuzzle = () => {
    beforeMove({ type: 'newPuzzle' });
    session.nextPuzzle();
  };
  const openNewPuzzles = () => {
    beforeMove({ type: 'newPuzzle' });
    session.playAgain();
  };

  /** As big as where it was picked up. */
  const findPieceSize = (piece: DraggedPiece): number => {
    if (piece.type === 'sign') {
      return piece.fromIndex === null ? screen.signs.size : screen.answer.signSize;
    }
    return answer.numbers.includes(piece.number) ? screen.answer.tileSize : screen.tiles.tileSize;
  };
  const draggedSize = draggedPiece ? findPieceSize(draggedPiece) : 0;

  const sideStyle = isSideBySide ? { width: sideWidth } : styles.stacked;

  return (
    <View {...dragArea} style={[styles.playArea, drag && grabbingCursor]}>
      <View style={screen.topBarPadding}>
        <GameTopBar
          status={level.name}
          isPlain
          count={{
            text: text.puzzleCount(puzzleNumber, puzzleCount),
            label: text.puzzleCountLabel(puzzleNumber, puzzleCount),
          }}
          onStop={onStop}
        />
      </View>
      <ScrollView
        ref={scrollArea}
        alwaysBounceVertical={false}
        scrollEnabled={!isPieceHeld}
        contentContainerStyle={[
          styles.content,
          isSideBySide ? styles.contentSideBySide : { gap: screen.gap },
          screen.contentPadding,
        ]}
      >
        <View style={[styles.answerSide, sideStyle, { gap: screen.gap }]}>
          <Target target={target} isRoomy={isRoomy} {...screen.target} />
          <AnswerRow
            ref={answerRow}
            puzzle={puzzle}
            isSolved={isSolved}
            isWrong={wrongAnswer !== null}
            answerLayout={screen.answer}
            draggedPiece={draggedPiece}
            targetIndex={drag ? drag.target : null}
            onPlaceView={keepPlaceView}
            onGrab={grab}
            onTakeBackNumber={takeBackNumber}
            onTakeBackSign={takeBackSign}
          />
        </View>
        <View style={[sideStyle, { gap: screen.innerGap }]}>
          {!isSolved && (
            <NumberTiles
              puzzle={puzzle}
              tilesLayout={screen.tiles}
              onNumberButton={keepPickButton}
              draggedPiece={draggedPiece}
              onPlace={placeNumber}
              onGrab={grab}
            />
          )}
          <View accessibilityLiveRegion="polite">
            {isSolved ? (
              <SolvedPanel
                target={target}
                isFinished={isFinished}
                isRoomy={isRoomy}
                nextLevel={nextLevel}
                onNextPuzzle={openNextPuzzle}
                onNextLevel={onNextLevel}
                onAllGames={onAllGames}
                onPlayAgain={openNewPuzzles}
              />
            ) : (
              <PlayingPanel
                message={message}
                messageLayout={screen.message}
                isRoomy={isRoomy}
                gap={screen.innerGap}
                signButtons={
                  signs.length > 1 && (
                    <SignButtons
                      signs={signs}
                      signsLayout={screen.signs}
                      onSignButton={keepPickButton}
                      onPlace={placeSign}
                      onGrab={grab}
                    />
                  )
                }
                onHint={giveHint}
              />
            )}
          </View>
        </View>
      </ScrollView>
      {drag && (
        <DraggedItem
          center={drag.centerInArea}
          size={draggedSize}
          borderRadius={drag.item.type === 'number' ? draggedSize * 0.22 : draggedSize / 2}
        >
          {drag.item.type === 'number' ? (
            <NumberFace number={drag.item.number} tileSize={draggedSize} />
          ) : (
            <SignFace sign={drag.item.sign} size={draggedSize} />
          )}
        </DraggedItem>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  playArea: { flex: 1, backgroundColor: makeTheNumberColors.background },
  content: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  contentSideBySide: { flexDirection: 'row', justifyContent: 'space-between' },
  answerSide: { alignItems: 'center' },
  stacked: { alignSelf: 'stretch' },
});
