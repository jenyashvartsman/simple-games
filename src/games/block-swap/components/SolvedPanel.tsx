import { Pressable, StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import type { Level } from '../../game.types';
import { blockSwapText } from '../blockSwapText';

type SolvedPanelProps = {
  moves: number;
  /** False on short screens, where the panel must be compact to fit. */
  isRoomy: boolean;
  /** Missing on the last level. */
  nextLevel?: Level;
  onNextLevel: () => void;
  onAllGames: () => void;
  onPlayAgain: () => void;
};

export function SolvedPanel({
  moves,
  isRoomy,
  nextLevel,
  onNextLevel,
  onAllGames,
  onPlayAgain,
}: SolvedPanelProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const { title, result, nextLevel: nextLevelLabel, allGames, playAgain } = blockSwapText.solved;
  const titleSize = isWide ? fluidSize(44, 0.054, 72) : 46;

  return (
    <View style={[styles.panel, isWide && styles.panelWide, !isRoomy && styles.panelCompact]}>
      <Heading
        style={[
          styles.title,
          isWide && styles.textWide,
          { fontSize: titleSize, lineHeight: titleSize },
        ]}
      >
        {title}
      </Heading>
      <Body
        weight="bold"
        style={[styles.result, isWide && styles.textWide, isWide && styles.resultWide]}
      >
        {result(moves)}
      </Body>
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
  panel: { gap: spaceUnit * 4 },
  panelWide: { gap: spaceUnit * 6 },
  panelCompact: { gap: spaceUnit * 3 },
  title: { color: colors.primary, textAlign: 'center' },
  textWide: { textAlign: 'left' },
  result: { fontSize: 20, lineHeight: 28, color: colors.textOnDark, textAlign: 'center' },
  resultWide: { fontSize: 24, lineHeight: 34 },
  playAgain: {
    minHeight: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playAgainLabel: { color: colors.textOnDark },
});
