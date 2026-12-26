import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { gameLayout } from '../theme/theme';
import { PlayTopBar, type PlayTopBarProps } from './PlayTopBar';
import type { GameLayoutSizes } from './useGameLayout';

/** Room for focus rings, which a ScrollView would cut off. */
const ringRoom = 8;

type GameLayoutProps = {
  layout: GameLayoutSizes;
  backgroundColor: string;
  topBar: Omit<PlayTopBarProps, 'isInPanel'>;
  message: ReactNode;
  buttons: ReactNode;
  /** True while a finger plays, so that the screen does not scroll. */
  isTouched?: boolean;
  /** The play area. */
  children: ReactNode;
};

/**
 * Places the parts of a game. It scrolls only if the device uses very large text.
 * The play area stays still when the message and the buttons change.
 */
export function GameLayout({
  layout,
  backgroundColor,
  topBar,
  message,
  buttons,
  isTouched = false,
  children,
}: GameLayoutProps) {
  const { isWide, edges, area, panelWidth, columnGap, rowGap, messageHeight, buttonsHeight } =
    layout;
  const messageView = <View accessibilityLiveRegion="polite">{message}</View>;

  if (isWide) {
    return (
      <View style={[styles.screen, styles.wide, edges, { backgroundColor, columnGap }]}>
        <View style={[styles.area, { width: area.width, height: area.height }]}>{children}</View>
        <ScrollView
          alwaysBounceVertical={false}
          style={[styles.panel, { width: panelWidth + ringRoom * 2 }]}
          contentContainerStyle={[styles.panelContent, { gap: rowGap }]}
        >
          <PlayTopBar {...topBar} isInPanel />
          {messageView}
          <View>{buttons}</View>
        </ScrollView>
      </View>
    );
  }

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
        contentContainerStyle={[styles.tallContent, sides, { gap: rowGap, paddingBottom }]}
      >
        <View style={[styles.slot, { minHeight: messageHeight }]}>{messageView}</View>
        <View style={[styles.area, { height: area.height }]}>{children}</View>
        <View style={[styles.slot, { minHeight: buttonsHeight }]}>{buttons}</View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  fill: { flex: 1 },
  wide: { flexDirection: 'row', justifyContent: 'center' },
  area: { alignItems: 'center', justifyContent: 'center' },
  panel: { flexGrow: 0, flexShrink: 0, margin: -ringRoom },
  panelContent: { flexGrow: 1, justifyContent: 'space-between', padding: ringRoom },
  tallContent: {
    flexGrow: 1,
    justifyContent: 'space-evenly',
    paddingTop: gameLayout.tall.spaceBelowTopBar,
  },
  slot: { justifyContent: 'center' },
});
