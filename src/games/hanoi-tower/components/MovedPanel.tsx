import { StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { PlayAgainButton } from '@/shared/components/PlayAgainButton';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { colors } from '@/shared/theme/theme';

import type { Level } from '../../game.types';
import { hanoiTowerText } from '../hanoiTowerText';
import type { HanoiTowerLayout } from './useHanoiTowerLayout';

type MovedPanelProps = {
  /** Such as "15 moves. That’s the fewest possible!". */
  result: string;
  /** Missing on the last level. */
  nextLevel?: Level;
  screen: HanoiTowerLayout;
  onNextLevel: () => void;
  onAllGames: () => void;
  onPlayAgain: () => void;
};

export function MovedPanel({
  result,
  nextLevel,
  screen,
  onNextLevel,
  onAllGames,
  onPlayAgain,
}: MovedPanelProps) {
  const { isSideBySide, titleSize, titleGap, resultTextSize, panelGap } = screen;
  const { title, nextLevel: nextLevelLabel, allGames, playAgain } = hanoiTowerText.moved;
  const textAlign = isSideBySide ? 'left' : 'center';

  return (
    <View style={{ gap: panelGap }}>
      <View style={{ gap: titleGap }}>
        <Heading
          style={[styles.title, { textAlign, fontSize: titleSize, lineHeight: titleSize * 1.05 }]}
        >
          {title}
        </Heading>
        <Body
          weight="bold"
          style={[
            styles.result,
            { textAlign, fontSize: resultTextSize, lineHeight: resultTextSize * 1.4 },
          ]}
        >
          {result}
        </Body>
      </View>
      {nextLevel ? (
        <PrimaryButton label={nextLevelLabel(nextLevel.name)} onPress={onNextLevel} onDark />
      ) : (
        <PrimaryButton label={allGames} onPress={onAllGames} onDark />
      )}
      <PlayAgainButton label={playAgain} textSize={19} onPress={onPlayAgain} />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.primary },
  result: { color: colors.textOnDark },
});
