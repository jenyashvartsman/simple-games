import { useWindowDimensions } from 'react-native';

import { useGameLayout } from '@/shared/game-layout/useGameLayout';

/** Largest tiles from this many Letters up, as a share of the width. */
const largestTiles = [
  { letters: 7, tall: { place: 0.125, mix: 0.225 }, lettersPerRow: 4, wide: 0.122 },
  { letters: 5, tall: { place: 0.185, mix: 0.305 }, lettersPerRow: 3, wide: 0.165 },
  { letters: 0, tall: { place: 0.31, mix: 0.46 }, lettersPerRow: 2, wide: 0.21 },
];

const between = (min: number, size: number, max: number) => Math.min(max, Math.max(min, size));

/** Sizes of the Game screen. The Places, the Mix and the message fit below the top bar. */
export function useWordMixLayout(wordLength: number) {
  const layout = useGameLayout();
  const { width, height } = useWindowDimensions();
  const { isWide, isShort, contentWidth, heightBelowTopBar, rowGap } = layout;
  const { tall, wide, lettersPerRow } =
    largestTiles.find(({ letters }) => wordLength >= letters) ?? largestTiles[0];

  // Wide windows have room for the whole Mix in one row, with tiles as large as the Places.
  const wideTile = Math.min(width * wide, height * 0.29);
  const largest = isWide
    ? { place: wideTile, mix: wideTile }
    : { place: contentWidth * tall.place, mix: contentWidth * tall.mix };
  const mixPerRow = isWide ? wordLength : lettersPerRow;
  const mixRows = Math.ceil(wordLength / mixPerRow);
  const placeGap = isWide ? 12 : 8;
  const mixGap = isWide ? 12 : 10;

  // Small enough for the longest message to stay in one line.
  const messageSize = Math.round(
    isWide ? between(18, height * 0.032, 30) : between(16, contentWidth * 0.0525, 28),
  );
  const messageLine = Math.round(messageSize * 1.4);
  const partGap = isWide ? height * 0.05 : rowGap;

  const heightForTiles = heightBelowTopBar - messageLine - partGap * 2 - mixGap * mixRows;
  const scale = Math.min(1, heightForTiles / (largest.place + largest.mix * mixRows));
  const placeWidth = Math.min(
    largest.place * scale,
    (contentWidth - placeGap * (wordLength - 1)) / wordLength,
  );

  const wideTitle = isShort ? 40 : between(48, height * 0.11, 110);
  const titleSize = Math.round(isWide ? wideTitle : between(44, contentWidth * 0.15, 80));

  return {
    layout,
    /** Between the parts. Tall windows spread them over the height instead. */
    partGap: isWide ? partGap : undefined,
    places: findTileLayout(placeWidth, placeGap),
    mix: { ...findTileLayout(largest.mix * scale, mixGap), lettersPerRow: mixPerRow },
    message: { fontSize: messageSize, lineHeight: messageLine },
    title: { fontSize: titleSize, lineHeight: Math.round(titleSize * 1.05) },
  };
}

const findTileLayout = (width: number, tileGap: number) => {
  const tileWidth = Math.floor(width);
  return { tileWidth, tileGap, letterSize: tileWidth * 0.63 };
};

export type TileLayout = ReturnType<typeof findTileLayout>;
export type MixLayout = ReturnType<typeof useWordMixLayout>['mix'];
