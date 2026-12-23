import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Game, Level } from '@/games/game.types';
import { Heading } from '@/shared/components/AppText';
import { BackIcon } from '@/shared/components/icons/BackIcon';
import { StartIcon } from '@/shared/components/icons/StartIcon';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { RoundIconButton } from '@/shared/components/RoundIconButton';
import { FadeIn } from '@/shared/motion/FadeIn';
import { useSavedProgress } from '@/shared/saved-progress/SavedProgressContext';
import { appText } from '@/shared/text/appText';
import { colors, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import { LevelPicker } from './LevelPicker';

type GameDetailsScreenProps = {
  game: Game;
  onStart: (level: Level) => void;
  onBack: () => void;
};

export function GameDetailsScreen({ game, onStart, onBack }: GameDetailsScreenProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const insets = useSafeAreaInsets();
  const { lastLevelId, bestResults, rememberLastLevel } = useSavedProgress(game.id);
  const { Picture, HowToPlay } = game;

  const selectedLevel = game.levels.find((level) => level.id === lastLevelId) ?? game.levels[0];
  const backButtonOffset = isWide
    ? { top: insets.top + spaceUnit * 8, left: insets.left + spaceUnit * 8 }
    : { top: insets.top + spaceUnit * 5, left: insets.left + spaceUnit * 4 };
  const panelPadding = isWide
    ? {
        paddingTop: insets.top + spaceUnit * 12,
        paddingBottom: insets.bottom + spaceUnit * 12,
        paddingLeft: fluidSize(20, 0.04, 64),
        paddingRight: insets.right + fluidSize(20, 0.04, 64),
      }
    : {
        paddingTop: spaceUnit * 7,
        paddingBottom: insets.bottom + spaceUnit * 8,
        paddingLeft: insets.left + spaceUnit * 5,
        paddingRight: insets.right + spaceUnit * 5,
      };

  return (
    <View style={styles.screen}>
      <StatusBar style={game.isPictureDark ? 'light' : 'dark'} />
      <FadeIn>
        <ScrollView contentContainerStyle={[styles.content, isWide && styles.contentWide]}>
          <View style={isWide ? styles.pictureWide : styles.picture}>
            <View
              accessible
              accessibilityRole="image"
              accessibilityLabel={game.pictureLabel}
              style={StyleSheet.absoluteFill}
            >
              <Picture />
            </View>
            <View style={[styles.backButton, backButtonOffset]}>
              <RoundIconButton
                label={appText.gameDetails.back}
                icon={<BackIcon />}
                onPress={onBack}
                onDark={game.isPictureDark}
              />
            </View>
          </View>

          <View style={[styles.panel, isWide && styles.panelWide, panelPadding]}>
            <Heading style={[styles.name, isWide && { fontSize: fluidSize(40, 0.05, 68) }]}>
              {game.name}
            </Heading>
            <HowToPlay level={selectedLevel} />
            <LevelPicker
              levels={game.levels}
              selectedLevel={selectedLevel}
              bestResults={bestResults}
              formatBestResult={game.formatBestResult}
              levelColors={game.levelColors}
              onPickLevel={(level) => rememberLastLevel(level.id)}
            />
            <PrimaryButton
              label={appText.gameDetails.start}
              icon={<StartIcon />}
              onPress={() => onStart(selectedLevel)}
            />
          </View>
        </ScrollView>
      </FadeIn>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  content: { flexGrow: 1 },
  contentWide: { flexDirection: 'row' },
  // The picture takes the height the text leaves free.
  picture: { flexGrow: 1, minHeight: 260 },
  pictureWide: { flexGrow: 1.3, flexShrink: 1, flexBasis: 340, minHeight: 340 },
  backButton: { position: 'absolute' },
  panel: { gap: spaceUnit * 5 },
  panelWide: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 340,
    justifyContent: 'center',
    gap: 30,
  },
  name: { fontSize: 42 },
});
