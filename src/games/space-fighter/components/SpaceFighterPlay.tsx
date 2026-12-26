import { useEffect, useRef, type ComponentRef } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, View } from 'react-native';

import { StartOverIcon } from '@/shared/components/icons/StartOverIcon';
import { isTouchScreen } from '@/shared/components/isTouchScreen';
import { isUsingKeyboard } from '@/shared/components/isUsingKeyboard';
import { RoundIconButton } from '@/shared/components/RoundIconButton';
import { StackedGameLayout } from '@/shared/game-layout/StackedGameLayout';
import { useWindowShape } from '@/shared/theme/useWindowShape';

import type { PlayProps } from '../../game.types';
import { fullLife } from '../logic/sky.types';
import { spaceFighterColors } from '../spaceFighterColors';
import { findSpaceFighterLevel } from '../spaceFighterLevels';
import { spaceFighterText } from '../spaceFighterText';
import { useSpaceFighterSession } from '../state/useSpaceFighterSession';
import { Sky } from './Sky';
import { useSpaceFighterLayout } from './useSpaceFighterLayout';
import { WaveEndPanel } from './WaveEndPanel';

export function SpaceFighterPlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const session = useSpaceFighterSession(findSpaceFighterLevel(level), useWindowShape(), onFinish);
  const { waves, waveIndex, windowShape, stage, aliensLeft, bumps, lifeLeft, isFinished } = session;
  const waveCount = waves.length;
  const isCleared = stage === 'cleared';
  const isWornOut = stage === 'wornOut';
  const isWaveOver = isCleared || isWornOut;
  const layout = useSpaceFighterLayout(windowShape);

  const sky = useRef<ComponentRef<typeof View>>(null);
  const result = useRef<ComponentRef<typeof View>>(null);
  const shouldMoveFocus = useRef(false);

  const { play, cleared, wornOut } = spaceFighterText;
  const wave = waves[waveIndex];
  const hasHelmets = wave[windowShape].some((row) => /[a-e]/.test(row));
  const messages = isTouchScreen() ? play.touchMessages : play.mouseMessages;
  const plainMessage = hasHelmets ? messages.helmets : messages.howToStart;
  const message = wave.hasBigAlien ? messages.bigAlien : plainMessage;
  const ending = isWornOut
    ? { title: wornOut.title, text: wornOut.text }
    : { title: cleared.title, text: cleared.score(bumps) };

  const messageNews = stage === 'waiting' ? message : '';
  const news = isWaveOver ? `${ending.title} ${ending.text}` : messageNews;
  // Android and browsers announce the live region below; iPhones have no live regions.
  useEffect(() => {
    if (Platform.OS !== 'ios' || news === '') return;
    AccessibilityInfo.announceForAccessibilityWithOptions(news, { queue: true });
  }, [news]);

  // The Sky or the button just used is gone, so keyboard focus moves to the result, just before
  // the Next button, or to the new Wave.
  useEffect(() => {
    if (shouldMoveFocus.current) (isWaveOver ? result : sky).current?.focus();
    shouldMoveFocus.current = false;
  }, [isWaveOver]);

  const keepingFocus = (openWave: () => void) => () => {
    shouldMoveFocus.current = isUsingKeyboard();
    openWave();
  };

  const findButtons = () => {
    if (isWornOut) return { nextLabel: wornOut.tryAgain, onNext: keepingFocus(session.startOver) };
    if (!isFinished) {
      return {
        nextLabel: cleared.nextWave,
        onNext: keepingFocus(session.nextWave),
        againLabel: cleared.doAgain,
        onAgain: keepingFocus(session.startOver),
      };
    }
    const again = { againLabel: cleared.playAgain, onAgain: keepingFocus(session.playAgain) };
    if (!nextLevel) return { nextLabel: cleared.allGames, onNext: onAllGames, ...again };
    return { nextLabel: cleared.nextLevel(nextLevel.name), onNext: onNextLevel, ...again };
  };

  const toGo = isCleared ? play.allDone : play.aliensToGo(aliensLeft);
  const life = play.lifeLeft(lifeLeft, fullLife);

  return (
    <StackedGameLayout
      layout={layout.layout}
      backgroundColor={spaceFighterColors.background}
      topBar={{
        status: play.waveCount(level.name, waveIndex + 1, waveCount),
        count: { text: toGo, label: play.waveCountLabel(waveIndex + 1, waveCount, toGo, life) },
        isCountBelow: true,
        actions: isWaveOver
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
      isTouched={!isWaveOver}
    >
      <View accessibilityLiveRegion="polite" style={[styles.playArea, layout.space]}>
        {isWaveOver ? (
          <WaveEndPanel
            ref={result}
            layout={layout}
            {...ending}
            isWornOut={isWornOut}
            buttons={findButtons()}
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
