import { StyleSheet, View } from 'react-native';

import { Heading } from '@/shared/components/AppText';
import { PlayAgainButton } from '@/shared/components/PlayAgainButton';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { colors, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import type { Level } from '../../game.types';
import { gardenMazeText } from '../gardenMazeText';

type FoundPanelProps = {
  /** False on short screens, where the panel must be compact to fit. */
  isRoomy: boolean;
  /** Missing on the last level. */
  nextLevel?: Level;
  onNextLevel: () => void;
  onAllGames: () => void;
  onPlayAgain: () => void;
};

export function FoundPanel({
  isRoomy,
  nextLevel,
  onNextLevel,
  onAllGames,
  onPlayAgain,
}: FoundPanelProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const { title, nextLevel: nextLevelLabel, allGames, playAgain } = gardenMazeText.found;
  const titleSize = isWide ? fluidSize(40, 0.046, 60) : 38;

  return (
    <View style={[styles.panel, !isRoomy && styles.panelCompact]}>
      <Heading
        style={[
          styles.title,
          isWide && styles.titleWide,
          { fontSize: titleSize, lineHeight: titleSize * 1.05 },
        ]}
      >
        {title}
      </Heading>
      {nextLevel ? (
        <PrimaryButton label={nextLevelLabel(nextLevel.name)} onPress={onNextLevel} onDark />
      ) : (
        <PrimaryButton label={allGames} onPress={onAllGames} onDark />
      )}
      <PlayAgainButton label={playAgain} onPress={onPlayAgain} />
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { gap: spaceUnit * 6 },
  panelCompact: { gap: spaceUnit * 3 },
  title: { color: colors.primary, textAlign: 'center' },
  titleWide: { textAlign: 'left' },
});
