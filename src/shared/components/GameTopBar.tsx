import { StyleSheet, View } from 'react-native';

import { appText } from '../text/appText';
import { colors, layout, spaceUnit } from '../theme/theme';
import { Heading } from './AppText';
import { StopIcon } from './icons/StopIcon';
import { RoundIconButton } from './RoundIconButton';

type GameTopBarProps = {
  /** Short game status, such as "Moves 4". */
  status: string;
  onStop: () => void;
};

export function GameTopBar({ status, onStop }: GameTopBarProps) {
  return (
    <View style={styles.bar}>
      <RoundIconButton label={appText.game.stop} icon={<StopIcon />} onPress={onStop} onDark />
      <View style={styles.status}>
        <Heading accessibilityRole="none" weight="bold" style={styles.statusText}>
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
  status: {
    minHeight: layout.minTouchTarget,
    borderRadius: layout.minTouchTarget / 2,
    paddingHorizontal: spaceUnit * 6,
    backgroundColor: colors.board,
    justifyContent: 'center',
  },
  statusText: { fontSize: 24, color: colors.textOnDark },
  // As wide as the Stop button, so the status stays centered.
  balance: { width: layout.minTouchTarget },
});
