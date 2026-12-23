import { StyleSheet } from 'react-native';

import { Body } from '@/shared/components/AppText';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import { wordMixText } from '../wordMixText';

/** Text only: the game picture above it already shows a Letter going into its Place. */
export function WordMixHowToPlay() {
  const isWide = useWideLayout();
  return (
    <Body style={isWide ? styles.instructionsWide : styles.instructions}>
      {wordMixText.howToPlay}
    </Body>
  );
}

const styles = StyleSheet.create({
  instructions: { fontSize: 19, lineHeight: 27 },
  instructionsWide: { fontSize: 22, lineHeight: 31 },
});
