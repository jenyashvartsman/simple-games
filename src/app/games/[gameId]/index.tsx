import { router, useLocalSearchParams } from 'expo-router';

import { PlaceholderScreen } from '@/screens/PlaceholderScreen';
import { BackIcon } from '@/shared/components/icons/BackIcon';
import { StartIcon } from '@/shared/components/icons/StartIcon';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { RoundIconButton } from '@/shared/components/RoundIconButton';
import { appText } from '@/shared/text/appText';
import { colors } from '@/shared/theme/theme';

export default function GameDetailsRoute() {
  const { gameId } = useLocalSearchParams<{ gameId: string }>();

  return (
    <PlaceholderScreen title={gameId} backgroundColor={colors.surfaceMuted}>
      <RoundIconButton
        label={appText.gameDetails.back}
        icon={<BackIcon />}
        onPress={() => router.replace('/')}
      />
      <PrimaryButton
        label={appText.gameDetails.start}
        icon={<StartIcon />}
        onPress={() =>
          router.push({
            pathname: '/games/[gameId]/play/[levelId]',
            params: { gameId, levelId: '3x3' },
          })
        }
      />
    </PlaceholderScreen>
  );
}
