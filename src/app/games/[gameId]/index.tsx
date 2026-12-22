import { Redirect, router, useLocalSearchParams } from 'expo-router';

import { findGame } from '@/games/gamesDirectory';
import { GameDetailsScreen } from '@/screens/game-details/GameDetailsScreen';

export default function GameDetailsRoute() {
  const { gameId } = useLocalSearchParams<{ gameId: string }>();
  const game = findGame(gameId);

  if (!game) return <Redirect href="/" />;

  return (
    <GameDetailsScreen
      game={game}
      onStart={(level) =>
        router.push({
          pathname: '/games/[gameId]/play/[levelId]',
          params: { gameId, levelId: level.id },
        })
      }
      onBack={() => router.dismissTo('/')}
    />
  );
}
