import { HowToPlayText } from '@/shared/components/HowToPlayText';

import { hanoiTowerText } from '../hanoiTowerText';

/** Text only: the game picture above it already shows a Ring being moved to the star. */
export function HanoiTowerHowToPlay() {
  return <HowToPlayText text={hanoiTowerText.howToPlay} />;
}
