import { StyleSheet } from 'react-native';

import { Body } from '@/shared/components/AppText';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import { gardenMazeText } from '../gardenMazeText';

/** Text only: the game picture above it already shows the mouse, the arrows and the cheese. */
export function GardenMazeHowToPlay() {
  const isWide = useWideLayout();
  return (
    <Body style={isWide ? styles.instructionsWide : styles.instructions}>
      {gardenMazeText.howToPlay}
    </Body>
  );
}

const styles = StyleSheet.create({
  instructions: { fontSize: 19, lineHeight: 27 },
  instructionsWide: { fontSize: 22, lineHeight: 31 },
});
