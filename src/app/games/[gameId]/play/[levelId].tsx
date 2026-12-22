import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { PlaceholderScreen } from '@/screens/PlaceholderScreen';
import { GameTopBar } from '@/shared/components/GameTopBar';
import { colors } from '@/shared/theme/theme';

export default function GameRoute() {
  const { gameId, levelId } = useLocalSearchParams<{ gameId: string; levelId: string }>();

  return (
    <PlaceholderScreen backgroundColor={colors.ink}>
      <StatusBar style="light" />
      <GameTopBar
        status={levelId}
        onStop={() => router.replace({ pathname: '/games/[gameId]', params: { gameId } })}
      />
    </PlaceholderScreen>
  );
}
