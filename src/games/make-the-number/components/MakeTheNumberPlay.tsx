import { useEffect, useRef, useState, type ComponentRef } from 'react';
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
import { SignButtons } from './SignButtons';
import { SignFace } from './SignFace';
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
  const { layout, isCompact } = screen;
  const { answerRow, keepPickButton, beforeMove } = useAnswerFocus(puzzle, isSolved);
  const [isPieceHeld, setIsPieceHeld] = useState(false);
  const placeViews = useRef({
    number: new Map<number, ComponentRef<typeof View>>(),
    sign: new Map<number, ComponentRef<typeof View>>(),
  });

  const { play: text, solved } = makeTheNumberText;
  const message = wrongAnswer
    ? text.notYet(workOut(wrongAnswer), workLeftToRight(wrongAnswer))
    : text.dragOrTap(puzzleRules);
  const solvedTitle = solved.title(target);

  const keepPlaceView = (
    type: DraggedPiece['type'],
    index: number,
    place: ComponentRef<typeof View> | null,
  ) => {
    if (place) placeViews.current[type].set(index, place);
    else placeViews.current[type].delete(index);
  };
  /** As soon as a Number or a Sign to pick from touches a Place. */
  const findDropReach = (piece: DraggedPiece) =>
    piece.type === 'number'
      ? (screen.answer.tileSize + screen.tiles.tileSize) / 2
      : Math.max(screen.answer.tileSize, (screen.answer.signSize + screen.signs.size) / 2);
  const findPlaceAt = (piece: DraggedPiece, center: ScreenPoint): number | null => {
    const places = [...placeViews.current[piece.type]];
    const closest = findClosest(
      center,
      places.map(([, place]) => findCenter(place)),
      findDropReach(piece),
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

  /** As big as where it was picked up. Over a Place it is as big as that, so it does not hide it. */
  const findPieceSize = (piece: DraggedPiece, isOverPlace: boolean): number => {
    if (piece.type === 'sign') {
      const isLikePlace = isOverPlace || piece.fromIndex !== null;
      return isLikePlace ? screen.answer.signSize : screen.signs.size;
    }
    const isLikePlace = isOverPlace || answer.numbers.includes(piece.number);
    return isLikePlace ? screen.answer.tileSize : screen.tiles.tileSize;
  };
  const draggedSize = drag ? findPieceSize(drag.item, drag.target !== null) : 0;

  const findNextButton = () => {
    if (!isFinished) return { nextLabel: solved.nextNumber, onNext: openNextPuzzle };
    if (!nextLevel) return { nextLabel: solved.allGames, onNext: onAllGames };
    return { nextLabel: solved.nextLevel(nextLevel.name), onNext: onNextLevel };
  };

  const targetView = <Target target={target} {...screen.target} />;
  const messageView = (
    <View accessibilityLiveRegion="polite">
      {isSolved ? (
        <CenteredMessage text={solvedTitle} isCheer {...screen.title} />
      ) : (
        <CenteredMessage text={message} {...screen.message} />
      )}
    </View>
  );
  const numberTiles = (
    <NumberTiles
      puzzle={puzzle}
      tilesLayout={screen.tiles}
      onNumberButton={keepPickButton}
      draggedPiece={draggedPiece}
      onPlace={placeNumber}
      onGrab={grab}
    />
  );
  const signButtons = signs.length > 1 && (
    <SignButtons
      signs={signs}
      signsLayout={screen.signs}
      onSignButton={keepPickButton}
      onPlace={placeSign}
      onGrab={grab}
    />
  );

  return (
    <View {...dragArea} style={[styles.playArea, drag && grabbingCursor]}>
      <StackedGameLayout
        layout={layout}
        backgroundColor={makeTheNumberColors.background}
        topBar={{
          status: level.name,
          count: {
            text: text.puzzleCount(puzzleNumber, puzzleCount),
            label: text.puzzleCountLabel(puzzleNumber, puzzleCount),
          },
          isCountBelow: true,
          actions: isSolved
            ? []
            : [
                <RoundIconButton
                  key="hint"
                  label={text.hint}
                  icon={<HintIcon />}
                  onPress={giveHint}
                  onDark
                  backgroundColor={makeTheNumberColors.place}
                />,
              ],
          onStop,
        }}
        isTouched={isPieceHeld}
      >
        {isCompact ? (
          <View style={styles.targetRow}>
            {targetView}
            <View style={styles.besideTarget}>{messageView}</View>
          </View>
        ) : (
          targetView
        )}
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
        {!isSolved && isCompact && (
          <View style={styles.piecesInRow}>
            {numberTiles}
            {signButtons}
          </View>
        )}
        {!isSolved && !isCompact && numberTiles}
        {!isSolved && !isCompact && signButtons}
        {!isCompact && messageView}
        {isSolved && (
          <View style={styles.buttons}>
            <EndButtons
              layout={layout}
              {...findNextButton()}
              againLabel={solved.playAgain}
              onAgain={isFinished ? openNewPuzzles : undefined}
              isInRow={isCompact}
              isLarge
            />
          </View>
        )}
      </StackedGameLayout>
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
  playArea: { flex: 1 },
  targetRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 24 },
  besideTarget: { flexShrink: 1 },
  piecesInRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  buttons: { width: '100%', maxWidth: 520, alignSelf: 'center' },
});
