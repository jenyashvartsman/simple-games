import Constants from 'expo-constants';
import { router } from 'expo-router';

import { AboutScreen } from '@/screens/about/AboutScreen';
import { appText } from '@/shared/text/appText';

export default function AboutRoute() {
  return (
    <AboutScreen
      version={Constants.expoConfig?.version}
      contactEmail={appText.about.contactEmail}
      onBack={() => router.dismissTo('/')}
    />
  );
}
