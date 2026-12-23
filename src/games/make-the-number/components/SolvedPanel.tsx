import { Pressable, StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import type { Level } from '../../game.types';
import { makeTheNumberText } from '../makeTheNumberText';

type SolvedPanelProps = {
  target: number;
  /** True after the last Puzzle of the Play Session. */
  isFinished: boolean;
  /** False on short screens, where the panel must be compact to fit. */
  isRoomy: boolean;
  /** Missing on the last level. */
  nextLevel?: Level;
  onNextPuzzle: () => void;
  onNextLevel: () => void;
  onAllGames: () => void;
  onPlayAgain: () => void;
};

export function SolvedPanel({
  target,
  isFinished,
  isRoomy,
  nextLevel,
  onNextPuzzle,
  onNextLevel,
  onAllGames,
  onPlayAgain,
}: SolvedPanelProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const {
    title,
    nextNumber,
    nextLevel: nextLevelLabel,
    allGames,
    playAgain,
  } = makeTheNumberText.solved;
  const titleSize = isWide ? fluidSize(38, 0.041, 52) : 38;

  const nextButton = () => {
    if (!isFinished) return <PrimaryButton label={nextNumber} onPress={onNextPuzzle} onDark />;
    if (!nextLevel) return <PrimaryButton label={allGames} onPress={onAllGames} onDark />;
    return <PrimaryButton label={nextLevelLabel(nextLevel.name)} onPress={onNextLevel} onDark />;
  };

  return (
    <View style={[styles.panel, !isRoomy && styles.panelCompact]}>
      <Heading style={[styles.title, { fontSize: titleSize, lineHeight: titleSize * 1.05 }]}>
        {title(target)}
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
