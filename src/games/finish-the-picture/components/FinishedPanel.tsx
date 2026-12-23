import { Pressable, StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors } from '@/shared/theme/theme';

import type { Level } from '../../game.types';
import { finishThePictureText } from '../finishThePictureText';
import type { Stars } from '../logic/drawing.types';
import { StarRow } from './StarRow';
import type { FinishThePictureLayout } from './useFinishThePictureLayout';

type FinishedPanelProps = {
  stars: Stars;
  /** True after the last Picture of the Play Session. */
  isFinished: boolean;
  /** Missing on the last level. */
  nextLevel?: Level;
  screen: FinishThePictureLayout;
  onNextPicture: () => void;
  onDrawAgain: () => void;
  onNextLevel: () => void;
  onAllGames: () => void;
  onPlayAgain: () => void;
};

export function FinishedPanel({
  stars,
  isFinished,
  nextLevel,
  screen,
  onNextPicture,
  onDrawAgain,
  onNextLevel,
  onAllGames,
  onPlayAgain,
}: FinishedPanelProps) {
  const { isSideBySide, titleSize, starSize, panelGap } = screen;
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const text = finishThePictureText.finished;
  const againLabel = isFinished ? text.playAgain : text.drawAgain;

  const nextButton = () => {
    if (!isFinished)
      return <PrimaryButton label={text.nextPicture} onPress={onNextPicture} onDark />;
    if (!nextLevel) return <PrimaryButton label={text.allGames} onPress={onAllGames} onDark />;
    return <PrimaryButton label={text.nextLevel(nextLevel.name)} onPress={onNextLevel} onDark />;
  };

  return (
    <View style={{ gap: panelGap }}>
      <View style={!isSideBySide && styles.centered}>
        <StarRow stars={stars} starSize={starSize} />
      </View>
      <Heading
        style={[
          styles.cheer,
          !isSideBySide && styles.cheerCentered,
          { fontSize: titleSize, lineHeight: titleSize * 1.05 },
        ]}
      >
        {text.cheer(stars)}
      </Heading>
      {nextButton()}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={againLabel}
        onPress={isFinished ? onPlayAgain : onDrawAgain}
        {...focusHandlers}
        style={[styles.again, focusRingStyle]}
      >
        <Body weight="heavy" style={styles.againLabel}>
          {againLabel}
        </Body>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: { alignItems: 'center' },
  cheer: { color: colors.primary },
  cheerCentered: { textAlign: 'center' },
  again: { minHeight: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  againLabel: { color: colors.textOnDark },
});
