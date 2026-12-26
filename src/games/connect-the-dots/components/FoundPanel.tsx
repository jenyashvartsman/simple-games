import { StyleSheet, View } from 'react-native';

import { Heading } from '@/shared/components/AppText';
import { PlayAgainButton } from '@/shared/components/PlayAgainButton';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { colors } from '@/shared/theme/theme';

import type { Level } from '../../game.types';
import { connectTheDotsText } from '../connectTheDotsText';
import type { ConnectTheDotsLayout } from './useConnectTheDotsLayout';

type FoundPanelProps = {
  /** Such as "It’s a duck!". */
  cheer: string;
  /** True after the last Hidden Picture of the Play Session. */
  isFinished: boolean;
  /** Missing on the last level. */
  nextLevel?: Level;
  screen: ConnectTheDotsLayout;
  onNextPicture: () => void;
  onDoAgain: () => void;
  onNextLevel: () => void;
  onAllGames: () => void;
  onPlayAgain: () => void;
};

export function FoundPanel({
  cheer,
  isFinished,
  nextLevel,
  screen,
  onNextPicture,
  onDoAgain,
  onNextLevel,
  onAllGames,
  onPlayAgain,
}: FoundPanelProps) {
  const { isSideBySide, titleSize, panelGap } = screen;
  const text = connectTheDotsText.found;
  const againLabel = isFinished ? text.playAgain : text.doAgain;

  const nextButton = () => {
    if (!isFinished)
      return <PrimaryButton label={text.nextPicture} onPress={onNextPicture} onDark />;
    if (!nextLevel) return <PrimaryButton label={text.allGames} onPress={onAllGames} onDark />;
    return <PrimaryButton label={text.nextLevel(nextLevel.name)} onPress={onNextLevel} onDark />;
  };

  return (
    <View style={{ gap: panelGap }}>
      <Heading
        style={[
          styles.cheer,
          !isSideBySide && styles.cheerCentered,
          { fontSize: titleSize, lineHeight: titleSize * 1.05 },
        ]}
      >
        {cheer}
      </Heading>
      {nextButton()}
      <PlayAgainButton label={againLabel} onPress={isFinished ? onPlayAgain : onDoAgain} />
    </View>
  );
}

const styles = StyleSheet.create({
  cheer: { color: colors.primary },
  cheerCentered: { textAlign: 'center' },
});
