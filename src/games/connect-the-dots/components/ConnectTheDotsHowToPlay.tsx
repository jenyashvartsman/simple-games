import { HowToPlayText } from '@/shared/components/HowToPlayText';

import { connectTheDotsText } from '../connectTheDotsText';

/** Text only: the game picture above it already shows dots being joined. */
export function ConnectTheDotsHowToPlay() {
  return <HowToPlayText text={connectTheDotsText.howToPlay} />;
}
