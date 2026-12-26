import { findPaper } from '@/shared/art/paper';
import { useGameLayout, type MessageSizes } from '@/shared/game-layout/useGameLayout';

/** Stars on tall windows. Shorter messages have smaller ones. */
const findTallStarSize = ({ titleLine, isTitleOnly }: MessageSizes) => {
  if (isTitleOnly) return 28;
  return titleLine < 36 ? 40 : 56;
};

/** Room for the Stars and the title of a finished Picture, the tallest message. */
const findMessageHeight = (sizes: MessageSizes) =>
  findTallStarSize(sizes) + sizes.gap + sizes.titleLine;

/** Sizes of the Game screen. The paper fills the play area. */
export function useFinishThePictureLayout() {
  const layout = useGameLayout({ findMessageHeight });
  const wideStarSize = layout.isShort ? 44 : 76;
  return {
    layout,
    paper: findPaper(layout),
    starSize: layout.isWide ? wideStarSize : findTallStarSize(layout.message),
  };
}
