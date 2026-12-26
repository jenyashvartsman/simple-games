import type { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Body, Heading } from '../components/AppText';
import { StopIcon } from '../components/icons/StopIcon';
import { RoundIconButton } from '../components/RoundIconButton';
import { appText } from '../text/appText';
import { colors, gameLayout, layout, spaceUnit } from '../theme/theme';

export type PlayTopBarProps = {
  /** The level, or a short status such as "Moves 4". */
  status: string;
  /** Such as "1/5", and how screen readers say it. */
  count?: { text: string; label: string };
  /** Shows the count below the status, for long level names next to a round button. */
  isCountBelow?: boolean;
  /** Round buttons on the right. */
  actions?: readonly ReactElement[];
  onStop: () => void;
  /** On wide windows it is at the top of the panel, with Stop in the corner of the screen. */
  isInPanel?: boolean;
};

const buttonGap = spaceUnit * 2;

/** Of round buttons next to each other. */
const findButtonsWidth = (buttons: number) =>
  Math.max(0, buttons * (layout.minTouchTarget + buttonGap) - buttonGap);

export function PlayTopBar({
  status,
  count,
  isCountBelow,
  actions = [],
  onStop,
  isInPanel,
}: PlayTopBarProps) {
  const stopButton = (
    <RoundIconButton label={appText.game.stop} icon={<StopIcon />} onPress={onStop} onDark />
  );
  const statusView = (
    <View style={[styles.status, isCountBelow && styles.statusAbove]}>
      <Heading accessibilityRole="none" weight="bold" style={styles.text}>
        {status}
      </Heading>
      {count && (
        <View accessible role="img" aria-label={count.label}>
          {isCountBelow ? (
            <Body weight="heavy" style={styles.countBelow}>
              {count.text}
            </Body>
          ) : (
            <Heading accessibilityRole="none" weight="bold" style={styles.text}>
              {count.text}
            </Heading>
          )}
        </View>
      )}
    </View>
  );

  if (isInPanel) {
    return (
      <View style={styles.bar}>
        {statusView}
        {stopButton}
      </View>
    );
  }
  return (
    <View style={styles.bar}>
      {/* Both sides are equally wide if there is room, so the status is in the center. */}
      <View style={[styles.side, { minWidth: findButtonsWidth(1) }]}>{stopButton}</View>
      {statusView}
      <View style={[styles.side, styles.actions, { minWidth: findButtonsWidth(actions.length) }]}>
        {actions}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: gameLayout.topBarHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spaceUnit,
  },
  side: { flex: 1, flexDirection: 'row' },
  actions: { justifyContent: 'flex-end', gap: buttonGap },
  status: { flexDirection: 'row', alignItems: 'center', columnGap: 7 },
  statusAbove: { flexDirection: 'column' },
  // Grandstander sits high in its line, so this centers it.
  text: { fontSize: 26, lineHeight: 29, paddingTop: 5, color: colors.textOnDark },
  countBelow: { fontSize: 17, lineHeight: 20, color: colors.textOnDark },
});
