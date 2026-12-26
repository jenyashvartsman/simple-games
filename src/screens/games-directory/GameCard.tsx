import { StyleSheet, View } from 'react-native';

import type { Game } from '@/games/game.types';
import { AppButton } from '@/shared/components/AppButton';
import { Body, Heading } from '@/shared/components/AppText';
import { appText } from '@/shared/text/appText';
import { colors, radii, spaceUnit } from '@/shared/theme/theme';
import { useWideLayout } from '@/shared/theme/useWideLayout';

type GameCardProps = {
  game: Game;
  onPress: () => void;
};

/** One card of the grid shown from two games up. */
export function GameCard({ game, onPress }: GameCardProps) {
  const isWide = useWideLayout();
  const { Picture } = game;

  return (
    <AppButton
      label={appText.gamesDirectory.gameCard(game.name, game.shortDescription)}
      onPress={onPress}
      size="card"
      placeStyle={styles.place}
      style={[styles.card, isWide && styles.cardWide]}
    >
      <View style={styles.picture}>
        <Picture />
      </View>
      <View style={isWide ? styles.textWide : styles.text}>
        <Heading
          accessibilityRole="none"
          weight="bold"
          style={isWide ? styles.nameWide : styles.name}
        >
          {game.name}
        </Heading>
        <Body style={isWide ? styles.descriptionWide : styles.description}>
          {game.shortDescription}
        </Body>
      </View>
    </AppButton>
  );
}

const styles = StyleSheet.create({
  place: { flex: 1 },
  card: { borderRadius: 22, overflow: 'hidden', backgroundColor: colors.surface },
  cardWide: { borderRadius: radii.md },
  picture: { width: '100%', aspectRatio: 4 / 3 },
  text: { padding: 14, paddingBottom: 18, gap: spaceUnit },
  textWide: { paddingTop: 18, paddingHorizontal: 22, paddingBottom: 22, gap: spaceUnit },
  name: { fontSize: 22 },
  nameWide: { fontSize: 28 },
  description: { fontSize: 15, lineHeight: 20 },
  descriptionWide: { fontSize: 17, lineHeight: 23 },
});
