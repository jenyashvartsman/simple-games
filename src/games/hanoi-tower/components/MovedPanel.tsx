import { Pressable, StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { useFocusRing } from '@/shared/components/useFocusRing';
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
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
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
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={playAgain}
        onPress={onPlayAgain}
        {...focusHandlers}
        style={[styles.playAgain, focusRingStyle]}
      >
        <Body weight="heavy" style={styles.playAgainLabel}>
          {playAgain}
        </Body>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.primary },
  result: { color: colors.textOnDark },
  playAgain: { minHeight: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  playAgainLabel: { fontSize: 19, color: colors.textOnDark },
});
