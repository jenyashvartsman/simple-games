import { HowToPlayText } from '@/shared/components/HowToPlayText';

import { spaceFighterText } from '../spaceFighterText';

/** Text only: the game picture above it already shows the Ship zapping Aliens. */
export function SpaceFighterHowToPlay() {
  return <HowToPlayText text={spaceFighterText.howToPlay} />;
}
