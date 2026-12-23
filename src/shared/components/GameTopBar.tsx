import { StyleSheet, View } from 'react-native';

import { appText } from '../text/appText';
import { colors, layout, spaceUnit } from '../theme/theme';
import { Heading } from './AppText';
import { StopIcon } from './icons/StopIcon';
import { RoundIconButton } from './RoundIconButton';

type GameTopBarProps = {
  /** Short game status, such as "Moves 4". */
  status: string;
  /** Shows the status as a title, with no background behind it. */
  isPlain?: boolean;
  /** Short count on the right, such as "1/5", and how screen readers say it. */
  count?: { text: string; label: string };
  onStop: () => void;
};

export function GameTopBar({ status, isPlain, count, onStop }: GameTopBarProps) {
  return (
    <View style={styles.bar}>
      <RoundIconButton label={appText.game.stop} icon={<StopIcon />} onPress={onStop} onDark />
      <View style={[styles.status, !isPlain && styles.statusPill]}>
        <Heading
          accessibilityRole="none"
          weight="bold"
          style={isPlain ? styles.statusTitle : styles.statusText}
        >
          {status}
        </Heading>
      </View>
      <View style={styles.balance}>
        {count && (
          <View accessible role="img" aria-label={count.label}>
            <Heading accessibilityRole="none" weight="bold" style={styles.count}>
              {count.text}
            </Heading>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  status: { minHeight: layout.minTouchTarget, justifyContent: 'center' },
  statusPill: {
    borderRadius: layout.minTouchTarget / 2,
    paddingHorizontal: spaceUnit * 6,
    backgroundColor: colors.board,
  },
  statusText: { fontSize: 24, color: colors.textOnDark },
  // Grandstander sits high in its line, so this centers it.
  statusTitle: { fontSize: 26, paddingTop: 5, color: colors.textOnDark },
  // As wide as the Stop button, so the status stays centered.
  balance: { width: layout.minTouchTarget },
  count: { fontSize: 24, paddingTop: 5, color: colors.textOnDark, textAlign: 'center' },
});
