import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Game } from '@/games/game.types';
import { Body, Heading } from '@/shared/components/AppText';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { FadeIn } from '@/shared/motion/FadeIn';
import { appText } from '@/shared/text/appText';
import { colors, layout, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import { GameCard } from './GameCard';
import { GameFeatureCard } from './GameFeatureCard';

type GamesDirectoryScreenProps = {
  games: readonly Game[];
  onPickGame: (game: Game) => void;
  onAbout: () => void;
};

export function GamesDirectoryScreen({ games, onPickGame, onAbout }: GamesDirectoryScreenProps) {
  const { width } = useWindowDimensions();
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const insets = useSafeAreaInsets();
  const { focusRingStyle, focusHandlers } = useFocusRing();

  const sidePadding = fluidSize(16, 0.04, 56);
  const gridGap = isWide ? fluidSize(12, 0.02, 28) : 14;
  const wideColumns = width >= layout.fourCardsMinWidth ? 4 : 3;
  const columns = isWide ? wideColumns : 2;
  const rows = Array.from({ length: Math.ceil(games.length / columns) }, (_, row) =>
    games.slice(row * columns, (row + 1) * columns),
  );

  return (
    <View style={styles.screen}>
      <FadeIn>
        <ScrollView
          contentContainerStyle={{
            paddingTop: insets.top + spaceUnit * 9,
            paddingBottom: insets.bottom + spaceUnit * (isWide ? 14 : 5),
            paddingLeft: insets.left + sidePadding,
            paddingRight: insets.right + sidePadding,
          }}
        >
          <View style={styles.page}>
            <View style={styles.header}>
              <Heading style={[styles.title, isWide && { fontSize: fluidSize(42, 0.05, 64) }]}>
                {appText.gamesDirectory.title}
              </Heading>
              <Pressable
                accessibilityRole="button"
                onPress={onAbout}
                {...focusHandlers}
                style={[styles.aboutButton, focusRingStyle]}
              >
                <Body weight="heavy" style={styles.aboutLabel}>
                  {appText.gamesDirectory.about}
                </Body>
              </Pressable>
            </View>

            {games.length === 1 ? (
              <GameFeatureCard game={games[0]} onPress={() => onPickGame(games[0])} />
            ) : (
              <View style={{ gap: gridGap }}>
                {rows.map((rowGames) => (
                  <View key={rowGames[0].id} style={[styles.row, { gap: gridGap }]}>
                    {rowGames.map((game) => (
                      <GameCard key={game.id} game={game} onPress={() => onPickGame(game)} />
                    ))}
                    {/* Keeps the cards of a short last row as wide as the others. */}
                    {Array.from({ length: columns - rowGames.length }, (_, space) => (
                      <View key={space} style={styles.emptySpace} />
                    ))}
                  </View>
                ))}
              </View>
            )}
          </View>
        </ScrollView>
      </FadeIn>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.primary },
  page: {
    width: '100%',
    maxWidth: layout.pageMaxWidth,
    alignSelf: 'center',
    gap: spaceUnit * 7,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spaceUnit * 4,
  },
  title: { flexShrink: 1, fontSize: 42 },
  aboutButton: {
    minHeight: 48,
    borderRadius: 24,
    paddingHorizontal: spaceUnit * 5,
    justifyContent: 'center',
    backgroundColor: colors.ink,
  },
  aboutLabel: { fontSize: 17, color: colors.textOnDark },
  row: { flexDirection: 'row' },
  emptySpace: { flex: 1 },
});
