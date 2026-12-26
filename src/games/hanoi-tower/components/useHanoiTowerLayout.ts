import { useWindowDimensions } from 'react-native';

import { useGameLayout, type GameLayoutSizes } from '@/shared/game-layout/useGameLayout';
import { gameLayout } from '@/shared/theme/theme';

import type { StandShape } from '../logic/findRingPlace';

/** Sizes of a title with a text below it. */
export type MessageText = {
  titleSize: number;
  titleLine: number;
  gap: number;
  textSize: number;
  textLine: number;
  /** Room for the longest message, so that nothing moves when it changes. */
  height?: number;
};

/** Where the message on a wide Stand starts, in percent from the top. */
export const messageTop = 3.5;

const between = (min: number, size: number, max: number) => Math.min(max, Math.max(min, size));

const findHeight = ({ titleLine, gap, textLine }: MessageText, titleLines: number, lines: number) =>
  titleLine * titleLines + gap + textLine * lines;

/** Sizes of the Game screen. The Stand gets all the room below the top bar that nothing else needs. */
export function useHanoiTowerLayout(isMoved: boolean) {
  const layout = useGameLayout();
  const { height } = useWindowDimensions();
  return layout.isWide ? findWideLayout(layout, height, isMoved) : findTallLayout(layout);
}

/** The message is above the Stand, and the result and buttons below it. */
function findTallLayout(layout: GameLayoutSizes) {
  const { contentWidth, heightBelowTopBar, rowGap, titleSize, textSize, buttonsHeight } = layout;
  const { titleLine, textLine, gap } = layout.message;
  const messageText: MessageText = { titleSize, titleLine, gap, textSize, textLine };
  // "15 moves. That’s the fewest possible!" stays in one line.
  const scoreSize = Math.min(textSize, Math.max(16, contentWidth * 0.048));
  const resultText: MessageText = {
    titleSize,
    titleLine,
    gap: 2,
    textSize: scoreSize,
    textLine: Math.round(scoreSize * 1.35),
  };

  // On phones the title and the longest message take two lines.
  const lines = contentWidth < titleSize * 14 ? 2 : 1;
  const playingHeight = findHeight(messageText, lines, lines);
  const movedHeight = findHeight(resultText, 1, lines) + rowGap + buttonsHeight;
  const standHeight = heightBelowTopBar - rowGap - Math.max(playingHeight, movedHeight);
  const shape: StandShape = { isWide: false, ringLimit: 96 };

  return {
    layout,
    messageText: { ...messageText, height: playingHeight },
    resultText,
    size: {
      width: contentWidth,
      height: Math.floor(Math.min(contentWidth * gameLayout.tall.maxAreaRatio, standHeight)),
      cornerRadius: 28,
      ringEdge: 4,
      pegWidth: contentWidth * 0.032,
      /** In percent of the Stand. */
      pegHeight: 71,
      shape,
    },
  };
}

/** The message is on the Stand, which gets lower to make room for the result and the buttons. */
function findWideLayout(layout: GameLayoutSizes, windowHeight: number, isMoved: boolean) {
  const { contentWidth, heightBelowTopBar, isShort, rowGap } = layout;
  const titleSize = Math.round(between(26, windowHeight * 0.05, 44));
  const textSize = Math.round(between(17, windowHeight * 0.027, 24));
  const messageText: MessageText = {
    titleSize,
    titleLine: Math.round(titleSize * 1.1),
    gap: 4,
    textSize,
    textLine: Math.round(textSize * 1.3),
  };
  const resultText: MessageText = isShort
    ? { titleSize: 28, titleLine: 30, gap: 2, textSize: 16, textLine: 20 }
    : { titleSize: 48, titleLine: 50, gap: 2, textSize: 21, textLine: 28 };

  // On a short window the result may need a second line.
  const movedHeight = findHeight(resultText, 1, isShort ? 2 : 1) + rowGap;
  const standHeight = Math.floor(heightBelowTopBar - (isMoved ? movedHeight : 0));
  const messageHeight = findHeight(messageText, 1, 1) + 6;
  const ringLimit = isMoved ? 96 : 100 - messageTop - (messageHeight / standHeight) * 100;
  const shape: StandShape = { isWide: true, ringLimit };

  return {
    layout,
    messageText,
    resultText,
    size: {
      width: contentWidth,
      height: standHeight,
      cornerRadius: 36,
      ringEdge: isShort ? 4 : 6,
      pegWidth: Math.min(22, contentWidth * 0.032),
      // The Pegs start 8 from the bottom, and end below the message.
      pegHeight: Math.min(68, ringLimit - 8),
      shape,
    },
  };
}

export type HanoiTowerLayout = ReturnType<typeof useHanoiTowerLayout>;
