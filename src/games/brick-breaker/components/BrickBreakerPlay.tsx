import { useEffect, useRef, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, View } from 'react-native';

import { StartOverIcon } from '@/shared/components/icons/StartOverIcon';
import { isUsingKeyboard } from '@/shared/components/isUsingKeyboard';
import { RoundIconButton } from '@/shared/components/RoundIconButton';
import { StackedGameLayout } from '@/shared/game-layout/StackedGameLayout';
import { useWindowShape } from '@/shared/theme/useWindowShape';

import type { PlayProps } from '../../game.types';
import { brickBreakerColors } from '../brickBreakerColors';
import { findBrickBreakerLevel } from '../brickBreakerLevels';
import { brickBreakerText } from '../brickBreakerText';
import { useBrickBreakerSession } from '../state/useBrickBreakerSession';
import { Board } from './Board';
import { ClearedPanel } from './ClearedPanel';
import { useBrickBreakerLayout } from './useBrickBreakerLayout';

export function BrickBreakerPlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const brickBreakerLevel = findBrickBreakerLevel(level);
  const session = useBrickBreakerSession(brickBreakerLevel, useWindowShape(), onFinish);
  const { boardIndex, boardCount, shape, stage, bricksLeft, drops, isFinished } = session;
  const isCleared = stage === 'cleared';
  const layout = useBrickBreakerLayout(shape);

  const board = useRef<ComponentRef<typeof View>>(null);
  const result = useRef<ComponentRef<typeof View>>(null);
  const shouldMoveFocus = useRef(false);

  const { play, cleared } = brickBreakerText;
  const hasGrayBricks = brickBreakerLevel.boards[shape][boardIndex].some((row) =>
    row.includes('X'),
  );
  const firstMessage = hasGrayBricks ? play.grayBricks : play.howToStart;
  const message = drops > 0 ? play.dropped : firstMessage;
  const score = cleared.score(drops);

  const news = isCleared ? `${cleared.title} ${score}` : stage === 'waiting' ? message : '';
  // Android and browsers announce the live region below; iPhones have no live regions.
  useEffect(() => {
    if (Platform.OS !== 'ios' || news === '') return;
    AccessibilityInfo.announceForAccessibilityWithOptions(news, { queue: true });
  }, [news]);

  // The Board or the button just used is gone, so keyboard focus moves to the result, just before
  // the Next button, or to the new Board.
  useEffect(() => {
    if (shouldMoveFocus.current) (isCleared ? result : board).current?.focus();
    shouldMoveFocus.current = false;
  }, [isCleared]);

  const keepingFocus = (openBoard: () => void) => () => {
    shouldMoveFocus.current = isUsingKeyboard();
    openBoard();
  };

  const findNextButton = () => {
    if (!isFinished)
      return { nextLabel: cleared.nextBoard, onNext: keepingFocus(session.nextBoard) };
    if (!nextLevel) return { nextLabel: cleared.allGames, onNext: onAllGames };
    return { nextLabel: cleared.nextLevel(nextLevel.name), onNext: onNextLevel };
  };

  const toGo = isCleared ? play.allDone : play.bricksToGo(bricksLeft);

  return (
    <StackedGameLayout
      layout={layout.layout}
      backgroundColor={brickBreakerColors.background}
      topBar={{
        status: play.boardCount(level.name, boardIndex + 1, boardCount),
        count: { text: toGo, label: play.boardCountLabel(boardIndex + 1, boardCount, toGo) },
        isCountBelow: true,
        actions: isCleared
          ? []
          : [
              <RoundIconButton
                key="startOver"
                label={play.startOver}
                icon={<StartOverIcon />}
                onPress={session.startOver}
                onDark
                backgroundColor={brickBreakerColors.board}
              />,
            ],
        onStop,
      }}
      isTouched={!isCleared}
    >
      <View accessibilityLiveRegion="polite" style={[styles.playArea, layout.space]}>
        {isCleared ? (
          <ClearedPanel
            ref={result}
            layout={layout}
            title={cleared.title}
            score={score}
            buttons={{
              ...findNextButton(),
              againLabel: isFinished ? cleared.playAgain : cleared.doAgain,
              onAgain: keepingFocus(isFinished ? session.playAgain : session.startOver),
            }}
          />
        ) : (
          <Board
            ref={board}
            session={session}
            size={layout.board}
            messageSize={layout.message}
            message={message}
            onPlay={(isByKeyboard) => {
              shouldMoveFocus.current = isByKeyboard;
            }}
          />
        )}
      </View>
    </StackedGameLayout>
  );
}

const styles = StyleSheet.create({
  playArea: { alignItems: 'center', justifyContent: 'center' },
});
