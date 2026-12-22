import { StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { appText } from '@/shared/text/appText';
import { colors, spaceUnit } from '@/shared/theme/theme';

type CrashScreenProps = {
  onBackToGames: () => void;
};

/** Uses no providers, because it can replace the whole app. */
export function CrashScreen({ onBackToGames }: CrashScreenProps) {
  return (
    <View style={styles.screen} accessibilityRole="alert">
      <Heading style={styles.title}>{appText.crash.title}</Heading>
      <Body style={styles.message}>{appText.crash.message}</Body>
      <PrimaryButton label={appText.crash.backToGames} onPress={onBackToGames} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spaceUnit * 6,
    padding: spaceUnit * 6,
    backgroundColor: colors.surface,
  },
  title: { fontSize: 46 },
  message: { textAlign: 'center' },
});
