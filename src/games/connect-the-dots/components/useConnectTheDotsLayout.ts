import { findPaper } from '@/shared/art/paper';
import { useGameLayout, type MessageSizes } from '@/shared/game-layout/useGameLayout';

/** Room for the title and how to join the Dots, or for the title and which Dot was wrong. */
const findMessageHeight = ({ titleLine, textLine, gap, isTitleOnly }: MessageSizes) =>
  titleLine + gap + textLine * (isTitleOnly ? 1 : 2);

/** Sizes of the Game screen. The paper fills the play area. */
export function useConnectTheDotsLayout() {
  const layout = useGameLayout({ findMessageHeight });
  return { layout, paper: findPaper(layout) };
}
