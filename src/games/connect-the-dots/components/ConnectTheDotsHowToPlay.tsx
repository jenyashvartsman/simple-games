import { StyleSheet } from 'react-native';

import { Body } from '@/shared/components/AppText';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import { connectTheDotsText } from '../connectTheDotsText';

/** Text only: the game picture above it already shows dots being joined. */
export function ConnectTheDotsHowToPlay() {
  const isWide = useWideLayout();
  return (
    <Body style={isWide ? styles.instructionsWide : styles.instructions}>
      {connectTheDotsText.howToPlay}
    </Body>
  );
}

const styles = StyleSheet.create({
  instructions: { fontSize: 19, lineHeight: 27 },
  instructionsWide: { fontSize: 22, lineHeight: 31 },
});
