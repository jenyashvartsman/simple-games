import { router } from 'expo-router';

import { PlaceholderScreen } from '@/screens/PlaceholderScreen';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { appText } from '@/shared/text/appText';
import { colors } from '@/shared/theme/theme';

export default function GamesDirectoryRoute() {
  return (
    <PlaceholderScreen title={appText.gamesDirectory.title} backgroundColor={colors.surface}>
      <PrimaryButton label="Block Swap" onPress={() => router.push('/games/block-swap')} />
      <PrimaryButton label={appText.about.title} onPress={() => router.push('/about')} />
    </PlaceholderScreen>
  );
}
