import { StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { EndButtons } from '@/shared/game-layout/EndButtons';
import type { GameLayoutSizes } from '@/shared/game-layout/useGameLayout';
import { colors } from '@/shared/theme/theme';

import { hanoiTowerText } from '../hanoiTowerText';
import type { MessageText } from './useHanoiTowerLayout';

type MovedPanelProps = {
  /** Such as "15 moves. That’s the fewest possible!". */
  result: string;
  /** Missing on the last level. */
  nextLevelName?: string;
  layout: GameLayoutSizes;
  text: MessageText;
  onNext: () => void;
  onPlayAgain: () => void;
};

/** The result and the buttons below a moved Tower. On wide windows they are next to each other. */
export function MovedPanel({
  result,
  nextLevelName,
  layout,
  text,
  onNext,
  onPlayAgain,
}: MovedPanelProps) {
  const { title, nextLevel, allGames, playAgain } = hanoiTowerText.moved;
  const { titleSize, titleLine, gap, textSize, textLine } = text;
  const { isWide, rowGap } = layout;
  const textAlign = isWide ? 'left' : 'center';

  return (
    <View style={isWide ? styles.wide : { gap: rowGap }}>
      <View style={[{ gap }, isWide && styles.wideResult]}>
        <Heading style={[styles.title, { textAlign, fontSize: titleSize, lineHeight: titleLine }]}>
          {title}
        </Heading>
        <Body
          weight="bold"
          style={[styles.result, { textAlign, fontSize: textSize, lineHeight: textLine }]}
        >
          {result}
        </Body>
      </View>
      <EndButtons
        layout={layout}
        nextLabel={nextLevelName ? nextLevel(nextLevelName) : allGames}
        onNext={onNext}
        againLabel={playAgain}
        onAgain={onPlayAgain}
        isInRow={isWide}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wide: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 8 },
  wideResult: { flex: 1 },
  title: { color: colors.primary },
  result: { color: colors.textOnDark },
});
