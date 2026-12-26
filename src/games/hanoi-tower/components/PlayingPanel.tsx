import { StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { PanelButton } from '@/shared/components/PanelButton';
import { colors, spaceUnit } from '@/shared/theme/theme';

import { hanoiTowerColors } from '../hanoiTowerColors';
import { hanoiTowerText } from '../hanoiTowerText';
import type { HanoiTowerLayout } from './useHanoiTowerLayout';

type PlayingPanelProps = {
  message: string;
  screen: HanoiTowerLayout;
  onHint: () => void;
  onStartOver: () => void;
};

export function PlayingPanel({ message, screen, onHint, onStartOver }: PlayingPanelProps) {
  const { isWide, isSideBySide, isRoomy, titleSize, titleGap } = screen;
  const { title, hint, startOver } = hanoiTowerText.play;
  const textAlign = isSideBySide ? 'left' : 'center';

  return (
    <View
      style={[
        { gap: spaceUnit * (isRoomy ? 7 : 3) },
        isSideBySide ? styles.panelBeside : styles.panelBelow,
      ]}
    >
      <View style={{ gap: titleGap }}>
        <Heading
          style={[styles.title, { textAlign, fontSize: titleSize, lineHeight: titleSize * 1.05 }]}
        >
          {title}
        </Heading>
        <Body weight="bold" style={[styles.message, isWide && styles.messageWide, { textAlign }]}>
          {message}
        </Body>
      </View>
      <View style={styles.buttons}>
        <PanelButton label={hint} backgroundColor={hanoiTowerColors.stand} onPress={onHint} />
        <PanelButton
          label={startOver}
          backgroundColor={hanoiTowerColors.stand}
          onPress={onStartOver}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panelBelow: { alignItems: 'center' },
  panelBeside: { alignItems: 'flex-start' },
  title: { color: colors.textOnDark },
  message: { fontSize: 17, lineHeight: 24, color: colors.textOnDark },
  messageWide: { fontSize: 22, lineHeight: 31 },
  buttons: { flexDirection: 'row', gap: spaceUnit * 3 },
});
