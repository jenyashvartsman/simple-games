import { HowToPlayText } from '@/shared/components/HowToPlayText';

import type { HowToPlayProps } from '../../game.types';
import { findPuzzleRules } from '../makeTheNumberLevels';
import { makeTheNumberText } from '../makeTheNumberText';

/** Text only: the game picture above it already shows a Number going into its Place. */
export function MakeTheNumberHowToPlay({ level }: HowToPlayProps) {
  return <HowToPlayText text={makeTheNumberText.howToPlay(findPuzzleRules(level))} />;
}
