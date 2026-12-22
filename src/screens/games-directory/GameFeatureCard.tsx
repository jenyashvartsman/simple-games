import { Pressable, StyleSheet, View } from 'react-native';

import type { Game } from '@/games/game.types';
import { Body, Heading } from '@/shared/components/AppText';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { appText } from '@/shared/text/appText';
import { colors, radii, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

type GameFeatureCardProps = {
  game: Game;
  onPress: () => void;
};

/** The large card shown while there is only one game. */
export function GameFeatureCard({ game, onPress }: GameFeatureCardProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const { focusRingStyle, focusHandlers } = useFocusRing();
  const { Picture } = game;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={appText.gamesDirectory.gameCard(game.name, game.shortDescription)}
      onPress={onPress}
      {...focusHandlers}
      style={[styles.card, isWide && styles.cardWide, focusRingStyle]}
    >
      <View style={isWide ? styles.pictureWide : styles.picture}>
        <Picture />
      </View>
      <View
        style={[
          styles.text,
          isWide && styles.textWide,
          isWide && { paddingHorizontal: fluidSize(20, 0.03, 48) },
        ]}
      >
        <Heading
          accessibilityRole="none"
          style={[styles.name, isWide && { fontSize: fluidSize(36, 0.045, 60) }]}
        >
          {game.name}
        </Heading>
        <Body style={isWide ? styles.descriptionWide : styles.description}>
          {game.shortDescription}
        </Body>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 32, overflow: 'hidden', backgroundColor: colors.surface },
  cardWide: { flexDirection: 'row', borderRadius: radii.lg },
  picture: { width: '100%', aspectRatio: 358 / 376 },
  pictureWide: { width: '57%', aspectRatio: 4 / 3 },
  text: {
    paddingTop: 26,
    paddingHorizontal: 22,
    paddingBottom: spaceUnit * 7,
    gap: 10,
  },
  textWide: { flex: 1, justifyContent: 'center', paddingVertical: 36, gap: spaceUnit * 4 },
  name: { fontSize: 38 },
  description: { fontSize: 19, lineHeight: 27 },
  descriptionWide: { fontSize: 22, lineHeight: 31 },
});
