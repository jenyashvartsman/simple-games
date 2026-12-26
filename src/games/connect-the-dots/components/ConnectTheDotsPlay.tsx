import { useEffect, useRef, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, View } from 'react-native';

import { isUsingKeyboard } from '@/shared/components/isUsingKeyboard';
import { EndButtons } from '@/shared/game-layout/EndButtons';
import { GameLayout } from '@/shared/game-layout/GameLayout';
import { GameMessage } from '@/shared/game-layout/GameMessage';

import type { PlayProps } from '../../game.types';
import { connectTheDotsColors } from '../connectTheDotsColors';
import { findDotsLevel } from '../connectTheDotsLevels';
import { connectTheDotsText } from '../connectTheDotsText';
import { useConnectTheDotsSession } from '../state/useConnectTheDotsSession';
import { HintButton } from './HintButton';
import { NextDotButton } from './NextDotButton';
import { Sheet } from './Sheet';
import { useConnectTheDotsLayout } from './useConnectTheDotsLayout';

export function ConnectTheDotsPlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const { hiddenPictures, alwaysGlows } = findDotsLevel(level);
  const session = useConnectTheDotsSession(hiddenPictures, onFinish);
  const { hiddenPicture, pictureNumber, pictureCount, joined, finger, isFound, isFinished } =
    session;
  const { joinedCount, wrongDot, isHinted } = joined;
  const { dots } = hiddenPicture;
  const nextNumber = joinedCount + 1;
  const { layout, paper } = useConnectTheDotsLayout();

  const sheet = useRef<ComponentRef<typeof View>>(null);
  const nextDotButton = useRef<ComponentRef<typeof View>>(null);
  const shouldMoveFocus = useRef(false);

  const { play: text, found, hiddenPictures: pictureNames } = connectTheDotsText;
  const title = joinedCount === 0 ? text.start : text.findNumber(nextNumber);
  const message = wrongDot === null ? text.howToJoin : text.wrongDot(wrongDot + 1, nextNumber);
  const cheer = found.cheer(pictureNames[hiddenPicture.id]);

  // Android and browsers announce the live region below; iPhones have no live regions.
  const playingNews = wrongDot === null ? title : message;
  const news = isFound ? cheer : playingNews;
  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    AccessibilityInfo.announceForAccessibilityWithOptions(news, { queue: true });
  }, [news]);

  // The button just used is gone, so keyboard focus moves to the found picture, just before the
  // Next button, or to the first Dot of a new one.
  useEffect(() => {
    if (shouldMoveFocus.current) (isFound ? sheet : nextDotButton).current?.focus();
    shouldMoveFocus.current = false;
  }, [isFound]);

  const keepingFocus = (move: () => void) => () => {
    shouldMoveFocus.current = isUsingKeyboard();
    move();
  };

  const findNextButton = () => {
    if (!isFinished)
      return { nextLabel: found.nextPicture, onNext: keepingFocus(session.nextPicture) };
    if (!nextLevel) return { nextLabel: found.allGames, onNext: onAllGames };
    return { nextLabel: found.nextLevel(nextLevel.name), onNext: onNextLevel };
  };
  // The shortest phones have room for one line: which Dot was wrong, but not how to join them.
  const isMessageShown = !layout.message.isTitleOnly || wrongDot !== null;

  return (
    <GameLayout
      layout={layout}
      backgroundColor={connectTheDotsColors.background}
      topBar={{
        status: level.name,
        count: {
          text: text.pictureCount(pictureNumber, pictureCount),
          label: text.pictureCountLabel(pictureNumber, pictureCount),
        },
        onStop,
      }}
      isTouched={finger !== null}
      message={
        isFound ? (
          <GameMessage layout={layout} title={cheer} isCheer />
        ) : (
          <GameMessage layout={layout} title={title} text={isMessageShown ? message : undefined} />
        )
      }
      buttons={
        isFound ? (
          <EndButtons
            layout={layout}
            {...findNextButton()}
            againLabel={isFinished ? found.playAgain : found.doAgain}
            onAgain={keepingFocus(isFinished ? session.playAgain : session.doAgain)}
          />
        ) : (
          !alwaysGlows && <HintButton layout={layout} onHint={session.giveHint} />
        )
      }
    >
      <Sheet
        ref={sheet}
        hiddenPicture={hiddenPicture}
        joined={joined}
        finger={finger}
        isFound={isFound}
        isGlowing={alwaysGlows || isHinted}
        paper={paper}
        onTouch={session.touchSheet}
        onMoveFinger={session.moveFinger}
        onLiftFinger={session.liftFinger}
      >
        {!isFound && (
          <NextDotButton
            ref={nextDotButton}
            nextDot={dots[joinedCount]}
            label={text.nextDot(nextNumber, dots.length)}
            sheetWidth={paper.sheetWidth}
            onJoin={keepingFocus(session.joinNextDot)}
          />
        )}
      </Sheet>
    </GameLayout>
  );
}
