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
  onStop: () => void;
};

export function GameTopBar({ status, isPlain, onStop }: GameTopBarProps) {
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
      <View style={styles.balance} />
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
});
