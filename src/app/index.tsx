import { router } from 'expo-router';

import { gamesDirectory } from '@/games/gamesDirectory';
import { GamesDirectoryScreen } from '@/screens/games-directory/GamesDirectoryScreen';

export default function GamesDirectoryRoute() {
  return (
    <GamesDirectoryScreen
      games={gamesDirectory}
      onPickGame={(game) =>
        router.push({ pathname: '/games/[gameId]', params: { gameId: game.id } })
      }
      onAbout={() => router.push('/about')}
    />
  );
}
