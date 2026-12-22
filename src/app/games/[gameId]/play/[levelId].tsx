import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { findGame, findLevel } from '@/games/gamesDirectory';
import { FadeIn } from '@/shared/motion/FadeIn';
import { useSavedProgress } from '@/shared/saved-progress/SavedProgressContext';

export default function GameRoute() {
  const { gameId, levelId } = useLocalSearchParams<{ gameId: string; levelId: string }>();
  const { rememberLastLevel, recordResult } = useSavedProgress(gameId);
  const game = findGame(gameId);
  const level = game && findLevel(game, levelId);

  if (!game || !level) return <Redirect href="/" />;

  const { Play } = game;
  const nextLevel = game.levels.at(game.levels.indexOf(level) + 1);

  const openNextLevel = () => {
    if (!nextLevel) return;
    rememberLastLevel(nextLevel.id);
    router.replace({
      pathname: '/games/[gameId]/play/[levelId]',
      params: { gameId, levelId: nextLevel.id },
    });
  };

  return (
    <FadeIn>
      <StatusBar style="light" />
      <Play
        key={level.id}
        level={level}
        nextLevel={nextLevel}
        onFinish={(result) => recordResult(level.id, result, game.isBetterResult)}
        onNextLevel={openNextLevel}
        onStop={() => router.dismissTo({ pathname: '/games/[gameId]', params: { gameId } })}
        onAllGames={() => router.dismissTo('/')}
      />
    </FadeIn>
  );
}
