import { Pressable, StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import type { Level } from '../../game.types';
import { wordMixText } from '../wordMixText';

type SolvedPanelProps = {
  /** True after the last Word of the Play Session. */
  isFinished: boolean;
  /** False on short screens, where the panel must be compact to fit. */
  isRoomy: boolean;
  /** Missing on the last level. */
  nextLevel?: Level;
  onNextWord: () => void;
  onNextLevel: () => void;
  onAllGames: () => void;
  onPlayAgain: () => void;
};

export function SolvedPanel({
  isFinished,
  isRoomy,
  nextLevel,
  onNextWord,
  onNextLevel,
  onAllGames,
  onPlayAgain,
}: SolvedPanelProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const { title, nextWord, nextLevel: nextLevelLabel, allGames, playAgain } = wordMixText.solved;
  const titleSize = isWide ? fluidSize(40, 0.046, 60) : 38;

  const nextButton = () => {
    if (!isFinished) return <PrimaryButton label={nextWord} onPress={onNextWord} onDark />;
    if (!nextLevel) return <PrimaryButton label={allGames} onPress={onAllGames} onDark />;
    return <PrimaryButton label={nextLevelLabel(nextLevel.name)} onPress={onNextLevel} onDark />;
  };

  return (
    <View style={[styles.panel, !isRoomy && styles.panelCompact]}>
      <Heading style={[styles.title, { fontSize: titleSize, lineHeight: titleSize * 1.05 }]}>
        {title}
      </Heading>
      {nextButton()}
      {isFinished && (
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
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { width: '100%', maxWidth: 480, alignSelf: 'center', gap: spaceUnit * 6 },
  panelCompact: { gap: spaceUnit * 3 },
  title: { color: colors.primary, textAlign: 'center' },
  playAgain: {
    minHeight: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playAgainLabel: { color: colors.textOnDark },
});
