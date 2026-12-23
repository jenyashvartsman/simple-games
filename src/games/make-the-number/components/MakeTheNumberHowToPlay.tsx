import { StyleSheet } from 'react-native';

import { Body } from '@/shared/components/AppText';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import type { HowToPlayProps } from '../../game.types';
import { findPuzzleRules } from '../makeTheNumberLevels';
import { makeTheNumberText } from '../makeTheNumberText';

/** Text only: the game picture above it already shows a Number going into its Place. */
export function MakeTheNumberHowToPlay({ level }: HowToPlayProps) {
  const isWide = useWideLayout();
  return (
    <Body style={isWide ? styles.instructionsWide : styles.instructions}>
      {makeTheNumberText.howToPlay(findPuzzleRules(level))}
    </Body>
  );
}

const styles = StyleSheet.create({
  instructions: { fontSize: 19, lineHeight: 27 },
  instructionsWide: { fontSize: 22, lineHeight: 31 },
});
