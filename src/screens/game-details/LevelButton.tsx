import { StyleSheet, View } from 'react-native';

import type { LevelColors } from '@/games/game.types';
import { AppButton } from '@/shared/components/AppButton';
import { Body } from '@/shared/components/AppText';
import { StarIcon } from '@/shared/components/icons/StarIcon';
import { appText } from '@/shared/text/appText';
import { colors, layout, radii, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

const appLevelColors: LevelColors = {
  selected: { background: colors.ink, text: colors.textOnDark },
  unselected: { background: colors.surfaceMuted, text: colors.ink },
};

type LevelButtonProps = {
  name: string;
  /** Smaller second line under the name. */
  detail?: string;
  isFinished: boolean;
  /** Shown next to the star of a finished level, if the game has one. */
  bestResult?: string;
  isSelected: boolean;
  levelColors?: LevelColors;
  onPress: () => void;
};

export function LevelButton({
  name,
  detail,
  isFinished,
  bestResult,
  isSelected,
  levelColors = appLevelColors,
  onPress,
}: LevelButtonProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const { background, text: color } = isSelected ? levelColors.selected : levelColors.unselected;
  const label = appText.gameDetails.level(name, detail);
  // Side by side, the buttons are at their narrowest just above the layout switch.
  const nameSize = isWide ? fluidSize(17, 0.022, 20) : 20;

  return (
    <AppButton
      label={isFinished ? appText.gameDetails.finishedLevel(label, bestResult) : label}
      isChosen={isSelected}
      onPress={onPress}
      placeStyle={styles.place}
      style={[
        styles.button,
        detail !== undefined && styles.buttonWithDetail,
        { backgroundColor: background },
      ]}
    >
      <Body weight="heavy" numberOfLines={1} style={{ fontSize: nameSize, color }}>
        {name}
      </Body>
      {detail !== undefined && (
        <Body weight="bold" numberOfLines={1} style={[styles.detail, { color }]}>
          {detail}
        </Body>
      )}
      {isFinished && (
        <View style={styles.best}>
          <StarIcon size={15} color={color} />
          {bestResult !== undefined && (
            <Body weight="heavy" numberOfLines={1} style={[styles.bestResult, { color }]}>
              {bestResult}
            </Body>
          )}
        </View>
      )}
    </AppButton>
  );
}

const styles = StyleSheet.create({
  place: { flex: 1 },
  button: {
    minHeight: layout.minTouchTarget,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Room for the name, the detail and a star, so finishing a level does not change the height.
  buttonWithDetail: { minHeight: 72 },
  detail: { fontSize: 15, lineHeight: 18 },
  best: { flexDirection: 'row', alignItems: 'center', gap: spaceUnit },
  bestResult: { fontSize: 15, lineHeight: 18 },
});
