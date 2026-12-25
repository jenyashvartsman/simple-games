import { StyleSheet } from 'react-native';

import { Body } from '@/shared/components/AppText';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import { hanoiTowerText } from '../hanoiTowerText';

/** Text only: the game picture above it already shows a Ring being moved to the star. */
export function HanoiTowerHowToPlay() {
  const isWide = useWideLayout();
  return (
    <Body style={isWide ? styles.instructionsWide : styles.instructions}>
      {hanoiTowerText.howToPlay}
    </Body>
  );
}

const styles = StyleSheet.create({
  instructions: { fontSize: 19, lineHeight: 27 },
  instructionsWide: { fontSize: 22, lineHeight: 31 },
});
