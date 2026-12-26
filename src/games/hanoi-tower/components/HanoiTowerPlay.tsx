import { useEffect, useRef, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, View } from 'react-native';

import { HintIcon } from '@/shared/components/icons/HintIcon';
import { StartOverIcon } from '@/shared/components/icons/StartOverIcon';
import { isUsingKeyboard } from '@/shared/components/isUsingKeyboard';
import { RoundIconButton } from '@/shared/components/RoundIconButton';
import { StackedGameLayout } from '@/shared/game-layout/StackedGameLayout';

import type { PlayProps } from '../../game.types';
import { hanoiTowerColors } from '../hanoiTowerColors';
import { findRingCount } from '../hanoiTowerLevels';
import { hanoiTowerText } from '../hanoiTowerText';
import { countFewestMoves } from '../logic/countFewestMoves';
import type { Peg } from '../logic/tower.types';
import { useHanoiTowerSession } from '../state/useHanoiTowerSession';
import { MovedPanel } from './MovedPanel';
import { PlayingMessage } from './PlayingMessage';
import { Stand } from './Stand';
import { useHanoiTowerLayout } from './useHanoiTowerLayout';

export function HanoiTowerPlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const ringCount = findRingCount(level);
  const session = useHanoiTowerSession(ringCount, onFinish);
  const { moves, pickedUpRing, draggedTo, hint, isTooBig, isMoved } = session;
  const { layout, size, messageText, resultText } = useHanoiTowerLayout(isMoved);
  const { isWide } = layout;

  const stand = useRef<ComponentRef<typeof View>>(null);
  const firstPegButton = useRef<ComponentRef<typeof View>>(null);
  const shouldMoveFocus = useRef(false);

  const { play, moved } = hanoiTowerText;
  const findMessage = () => {
    if (isTooBig) return play.tooBig;
    if (pickedUpRing !== null && !draggedTo) return play.tapAnotherPeg;
    return hint ? play.followHint : play.dragTopRing;
  };
  const message = findMessage();
  const result = moved.result(moves, countFewestMoves(ringCount));

  // Android and browsers announce the live regions below; iPhones have no live regions.
  const news = isMoved ? `${moved.title} ${result}` : message;
  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    AccessibilityInfo.announceForAccessibilityWithOptions(news, { queue: true });
  }, [news]);

  // The button just used is gone, so keyboard focus moves to the moved Tower, just before the
  // Next button, or to the first Peg of a new one.
  useEffect(() => {
    if (shouldMoveFocus.current) (isMoved ? stand : firstPegButton).current?.focus();
    shouldMoveFocus.current = false;
  }, [isMoved]);

  const pressPeg = (peg: Peg) => {
    shouldMoveFocus.current = isUsingKeyboard();
    session.tapPeg(peg);
  };
  const playAgain = () => {
    shouldMoveFocus.current = isUsingKeyboard();
    session.startOver();
  };

  const playingMessage = !isMoved && <PlayingMessage message={message} text={messageText} />;

  return (
    <StackedGameLayout
      layout={layout}
      backgroundColor={hanoiTowerColors.background}
      topBar={{
        status: play.moves(moves),
        actions: isMoved
          ? []
          : [
              <RoundIconButton
                key="hint"
                label={play.hint}
                icon={<HintIcon />}
                onPress={session.giveHint}
                onDark
                backgroundColor={hanoiTowerColors.stand}
              />,
              <RoundIconButton
                key="startOver"
                label={play.startOver}
                icon={<StartOverIcon />}
                onPress={session.startOver}
                onDark
                backgroundColor={hanoiTowerColors.stand}
              />,
            ],
        onStop,
      }}
      isTouched={draggedTo !== null}
    >
      {!isWide && playingMessage}
      <Stand
        ref={stand}
        firstPegButton={firstPegButton}
        session={session}
        size={size}
        message={isWide && playingMessage}
        onPressPeg={pressPeg}
      />
      {/* Always there, so that browsers and Android announce the result. */}
      <View accessibilityLiveRegion="polite" style={!isMoved && styles.empty}>
        {isMoved && (
          <MovedPanel
            result={result}
            nextLevelName={nextLevel?.name}
            layout={layout}
            text={resultText}
            onNext={nextLevel ? onNextLevel : onAllGames}
            onPlayAgain={playAgain}
          />
        )}
      </View>
    </StackedGameLayout>
  );
}

const styles = StyleSheet.create({
  // Out of the way, so that it takes no space.
  empty: { position: 'absolute' },
});
