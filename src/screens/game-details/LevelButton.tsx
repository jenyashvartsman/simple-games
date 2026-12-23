import { Pressable, StyleSheet, View } from 'react-native';

import type { LevelColors } from '@/games/game.types';
import { Body } from '@/shared/components/AppText';
import { chosenState } from '@/shared/components/chosenState';
import { StarIcon } from '@/shared/components/icons/StarIcon';
import { useFocusRing } from '@/shared/components/useFocusRing';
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
  /** Shown instead of the name, which screen readers still say. */
  buttonName?: string;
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
  buttonName = name,
  detail,
  isFinished,
  bestResult,
  isSelected,
  levelColors = appLevelColors,
  onPress,
}: LevelButtonProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const { focusRingStyle, focusHandlers } = useFocusRing();
  const { background, text: color } = isSelected ? levelColors.selected : levelColors.unselected;
  const label = appText.gameDetails.level(name, detail);
  // Side by side, the buttons are at their narrowest just above the layout switch.
  const nameSize = isWide ? fluidSize(17, 0.022, 20) : 20;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isFinished ? appText.gameDetails.finishedLevel(label, bestResult) : label}
      {...chosenState(isSelected)}
      onPress={onPress}
      {...focusHandlers}
      style={[
        styles.button,
        detail !== undefined && styles.buttonWithDetail,
        { backgroundColor: background },
        focusRingStyle,
      ]}
    >
      <Body weight="heavy" numberOfLines={1} style={{ fontSize: nameSize, color }}>
        {buttonName}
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
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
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
