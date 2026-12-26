import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { gameLayout } from '../theme/theme';
import { PlayTopBar, type PlayTopBarProps } from './PlayTopBar';
import type { GameLayoutSizes } from './useGameLayout';

type StackedGameLayoutProps = {
  layout: GameLayoutSizes;
  backgroundColor: string;
  topBar: Omit<PlayTopBarProps, 'isInPanel'>;
  /** Puts the parts in the middle, this far apart, instead of spreading them over the height. */
  gap?: number;
  /** True while a finger plays, so that the screen does not scroll. */
  isTouched?: boolean;
  /** The parts of the game, from top to bottom. */
  children: ReactNode;
};

/** The top bar with everything else below it. It scrolls only if the device uses very large text. */
export function StackedGameLayout({
  layout: { edges, rowGap },
  backgroundColor,
  topBar,
  gap,
  isTouched = false,
  children,
}: StackedGameLayoutProps) {
  const { paddingTop, paddingBottom, ...sides } = edges;
  return (
    <View style={[styles.screen, { backgroundColor, paddingTop }]}>
      <View style={sides}>
        <PlayTopBar {...topBar} />
      </View>
      <ScrollView
        alwaysBounceVertical={false}
        scrollEnabled={!isTouched}
        style={styles.fill}
        contentContainerStyle={[
          styles.content,
          sides,
          { gap: gap ?? rowGap, paddingBottom },
          gap !== undefined && styles.together,
        ]}
      >
        {children}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  together: { justifyContent: 'center' },
  screen: { flex: 1 },
  fill: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: 'space-evenly',
    paddingTop: gameLayout.spaceBelowTopBar,
  },
});
