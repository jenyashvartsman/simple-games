import { router } from 'expo-router';

import { PlaceholderScreen } from '@/screens/PlaceholderScreen';
import { BackIcon } from '@/shared/components/icons/BackIcon';
import { RoundIconButton } from '@/shared/components/RoundIconButton';
import { appText } from '@/shared/text/appText';
import { colors } from '@/shared/theme/theme';

export default function AboutRoute() {
  return (
    <PlaceholderScreen title={appText.about.title} backgroundColor={colors.about}>
      <RoundIconButton
        label={appText.gameDetails.back}
        icon={<BackIcon />}
        onPress={() => router.replace('/')}
      />
    </PlaceholderScreen>
  );
}
