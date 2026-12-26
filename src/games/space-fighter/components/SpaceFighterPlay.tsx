import { useEffect, useRef, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, View } from 'react-native';

import { StartOverIcon } from '@/shared/components/icons/StartOverIcon';
import { isTouchScreen } from '@/shared/components/isTouchScreen';
import { isUsingKeyboard } from '@/shared/components/isUsingKeyboard';
import { RoundIconButton } from '@/shared/components/RoundIconButton';
import { StackedGameLayout } from '@/shared/game-layout/StackedGameLayout';
import { useWindowShape } from '@/shared/theme/useWindowShape';

import type { PlayProps } from '../../game.types';
import { spaceFighterColors } from '../spaceFighterColors';
import { findSpaceFighterLevel } from '../spaceFighterLevels';
import { spaceFighterText } from '../spaceFighterText';
import { useSpaceFighterSession } from '../state/useSpaceFighterSession';
import { ClearedPanel } from './ClearedPanel';
import { Sky } from './Sky';
import { useSpaceFighterLayout } from './useSpaceFighterLayout';

export function SpaceFighterPlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const session = useSpaceFighterSession(findSpaceFighterLevel(level), useWindowShape(), onFinish);
  const { waves, waveIndex, windowShape, stage, aliensLeft, bumps, isFinished } = session;
  const waveCount = waves.length;
  const isCleared = stage === 'cleared';
  const layout = useSpaceFighterLayout(windowShape);

  const sky = useRef<ComponentRef<typeof View>>(null);
  const result = useRef<ComponentRef<typeof View>>(null);
  const shouldMoveFocus = useRef(false);

  const { play, cleared } = spaceFighterText;
  const wave = waves[waveIndex];
  const hasHelmets = wave[windowShape].some((row) => /[a-e]/.test(row));
  const messages = isTouchScreen() ? play.touchMessages : play.mouseMessages;
  const plainMessage = hasHelmets ? messages.helmets : messages.howToStart;
  const message = wave.hasBigAlien ? messages.bigAlien : plainMessage;
  const score = cleared.score(bumps);

  const news = isCleared ? `${cleared.title} ${score}` : stage === 'waiting' ? message : '';
  // Android and browsers announce the live region below; iPhones have no live regions.
  useEffect(() => {
    if (Platform.OS !== 'ios' || news === '') return;
    AccessibilityInfo.announceForAccessibilityWithOptions(news, { queue: true });
  }, [news]);

  // The Sky or the button just used is gone, so keyboard focus moves to the result, just before
  // the Next button, or to the new Wave.
  useEffect(() => {
    if (shouldMoveFocus.current) (isCleared ? result : sky).current?.focus();
    shouldMoveFocus.current = false;
  }, [isCleared]);

  const keepingFocus = (openWave: () => void) => () => {
    shouldMoveFocus.current = isUsingKeyboard();
    openWave();
  };

  const findNextButton = () => {
    if (!isFinished) return { nextLabel: cleared.nextWave, onNext: keepingFocus(session.nextWave) };
    if (!nextLevel) return { nextLabel: cleared.allGames, onNext: onAllGames };
    return { nextLabel: cleared.nextLevel(nextLevel.name), onNext: onNextLevel };
  };

  const toGo = isCleared ? play.allDone : play.aliensToGo(aliensLeft);

  return (
    <StackedGameLayout
      layout={layout.layout}
      backgroundColor={spaceFighterColors.background}
      topBar={{
        status: play.waveCount(level.name, waveIndex + 1, waveCount),
        count: { text: toGo, label: play.waveCountLabel(waveIndex + 1, waveCount, toGo) },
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
                backgroundColor={spaceFighterColors.sky}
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
          <Sky
            ref={sky}
            session={session}
            size={layout.sky}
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
