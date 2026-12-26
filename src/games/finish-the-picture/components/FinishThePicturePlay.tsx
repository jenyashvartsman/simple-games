import { useEffect, useRef, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, View } from 'react-native';

import { isUsingKeyboard } from '@/shared/components/isUsingKeyboard';
import { EndButtons } from '@/shared/game-layout/EndButtons';
import { GameLayout } from '@/shared/game-layout/GameLayout';
import { GameMessage } from '@/shared/game-layout/GameMessage';

import type { PlayProps } from '../../game.types';
import { finishThePictureColors } from '../finishThePictureColors';
import { findPictureLevel } from '../finishThePictureLevels';
import { finishThePictureText } from '../finishThePictureText';
import { useFinishThePictureSession } from '../state/useFinishThePictureSession';
import { DrawingButtons } from './DrawingButtons';
import { Sheet } from './Sheet';
import { StarRow } from './StarRow';
import { useFinishThePictureLayout } from './useFinishThePictureLayout';

/** In ms. A second tap on Done this soon would land on the button that takes its place. */
const doubleTapTime = 400;

export function FinishThePicturePlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const { pictures, guide, whatToDraw } = findPictureLevel(level);
  const session = useFinishThePictureSession(pictures, onFinish);
  const { picture, pictureNumber, pictureCount, lines, isDrawing, stars, isFinished } = session;
  const isPictureFinished = stars !== null;
  const { layout, paper, starSize } = useFinishThePictureLayout();

  const sheet = useRef<ComponentRef<typeof View>>(null);
  const shouldFocusSheet = useRef(false);
  const doneAt = useRef(0);

  const { play: text, finished } = finishThePictureText;

  // Android and browsers announce the live region below; iPhones have no live regions.
  const news = stars && `${finished.cheer(stars)} ${finished.stars(stars)}`;
  useEffect(() => {
    if (Platform.OS !== 'ios' || !news) return;
    AccessibilityInfo.announceForAccessibilityWithOptions(news, { queue: true });
  }, [news]);

  // The button just used is gone, so keyboard focus moves to the Sheet, just before the new ones.
  useEffect(() => {
    if (shouldFocusSheet.current) sheet.current?.focus();
    shouldFocusSheet.current = false;
  }, [isPictureFinished]);

  const finishPicture = () => {
    shouldFocusSheet.current = isUsingKeyboard();
    doneAt.current = Date.now();
    session.finishPicture();
  };
  const unlessDoubleTap = (move: () => void) => () => {
    if (Date.now() - doneAt.current < doubleTapTime) return;
    shouldFocusSheet.current = isUsingKeyboard();
    move();
  };

  const findNextButton = () => {
    if (!isFinished) return { nextLabel: finished.nextPicture, onNext: session.nextPicture };
    if (!nextLevel) return { nextLabel: finished.allGames, onNext: onAllGames };
    return { nextLabel: finished.nextLevel(nextLevel.name), onNext: onNextLevel };
  };
  const { nextLabel, onNext } = findNextButton();

  return (
    <GameLayout
      layout={layout}
      backgroundColor={finishThePictureColors.background}
      topBar={{
        status: level.name,
        count: {
          text: text.pictureCount(pictureNumber, pictureCount),
          label: text.pictureCountLabel(pictureNumber, pictureCount),
        },
        onStop,
      }}
      isTouched={isDrawing}
      message={
        stars === null ? (
          <GameMessage layout={layout} title={text.title} text={whatToDraw} />
        ) : (
          <GameMessage layout={layout} title={finished.cheer(stars)} isCheer>
            <StarRow stars={stars} starSize={starSize} />
          </GameMessage>
        )
      }
      buttons={
        isPictureFinished ? (
          <EndButtons
            layout={layout}
            nextLabel={nextLabel}
            onNext={unlessDoubleTap(onNext)}
            againLabel={isFinished ? finished.playAgain : finished.drawAgain}
            onAgain={unlessDoubleTap(isFinished ? session.playAgain : session.drawAgain)}
          />
        ) : (
          <DrawingButtons
            layout={layout}
            hasLines={lines.length > 0}
            onUndo={session.undoLine}
            onDone={finishPicture}
          />
        )
      }
    >
      <Sheet
        ref={sheet}
        picture={picture}
        guide={guide}
        lines={lines}
        isPictureFinished={isPictureFinished}
        paper={paper}
        onStartLine={session.startLine}
        onExtendLine={session.extendLine}
        onEndLine={session.endLine}
      />
    </GameLayout>
  );
}
