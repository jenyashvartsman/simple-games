import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { Body } from '@/shared/components/AppText';
import { StarIcon } from '@/shared/components/icons/StarIcon';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { appText } from '@/shared/text/appText';
import { colors, layout, radii, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

type LevelButtonProps = {
  name: string;
  /** Missing until the level is finished. */
  bestResult?: string;
  isSelected: boolean;
  onPress: () => void;
};

// Browsers announce a chosen button as "pressed"; phones announce it as "selected".
const chosenState = (isSelected: boolean) =>
  Platform.OS === 'web' ? { 'aria-pressed': isSelected } : { 'aria-selected': isSelected };

export function LevelButton({ name, bestResult, isSelected, onPress }: LevelButtonProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const { focusRingStyle, focusHandlers } = useFocusRing();
  const color = isSelected ? colors.textOnDark : colors.ink;
  // Side by side, the buttons are at their narrowest just above the layout switch.
  const nameSize = isWide ? fluidSize(17, 0.022, 20) : 20;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        bestResult === undefined ? name : appText.gameDetails.finishedLevel(name, bestResult)
      }
      {...chosenState(isSelected)}
      onPress={onPress}
      {...focusHandlers}
      style={[styles.button, isSelected && styles.selected, focusRingStyle]}
    >
      <Body weight="heavy" numberOfLines={1} style={{ fontSize: nameSize, color }}>
        {name}
      </Body>
      {bestResult !== undefined && (
        <View style={styles.best}>
          <StarIcon size={15} color={color} />
          <Body weight="heavy" numberOfLines={1} style={[styles.bestResult, { color }]}>
            {bestResult}
          </Body>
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
    backgroundColor: colors.surfaceMuted,
  },
  selected: { backgroundColor: colors.ink },
  best: { flexDirection: 'row', alignItems: 'center', gap: spaceUnit },
  bestResult: { fontSize: 15, lineHeight: 18 },
});
