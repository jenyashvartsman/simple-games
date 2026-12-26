import { HowToPlayText } from '@/shared/components/HowToPlayText';

import { wordMixText } from '../wordMixText';

/** Text only: the game picture above it already shows a Letter going into its Place. */
export function WordMixHowToPlay() {
  return <HowToPlayText text={wordMixText.howToPlay} />;
}
