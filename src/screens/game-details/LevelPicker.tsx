import { StyleSheet, View } from 'react-native';

import type { Level, LevelColors, Result } from '@/games/game.types';
import { appText } from '@/shared/text/appText';
import { spaceUnit } from '@/shared/theme/theme';
import { useWindowShape } from '@/shared/theme/useWindowShape';

import { LevelButton } from './LevelButton';

/** Up to 4 levels share one row. 5 or 6 are in rows of 3, and more are in rows of 4. */
function findColumnCount(levelCount: number): number {
  if (levelCount <= 4) return levelCount;
  return levelCount <= 6 ? 3 : 4;
}

type LevelPickerProps = {
  levels: readonly Level[];
  selectedLevel: Level;
  bestResults: Readonly<Record<string, Result>>;
  formatBestResult?: (result: Result) => string;
  levelColors?: LevelColors;
  onPickLevel: (level: Level) => void;
};

export function LevelPicker({
  levels,
  selectedLevel,
  bestResults,
  formatBestResult,
  levelColors,
  onPickLevel,
}: LevelPickerProps) {
  const windowShape = useWindowShape();
  const columns = findColumnCount(levels.length);
  const rows = Array.from({ length: Math.ceil(levels.length / columns) }, (_, row) =>
    levels.slice(row * columns, (row + 1) * columns),
  );

  return (
    <View role="group" aria-label={appText.gameDetails.levels} style={styles.levels}>
      {rows.map((rowLevels) => (
        <View key={rowLevels[0].id} style={styles.row}>
          {rowLevels.map((level) => {
            const { detail } = level;
            const bestResult = bestResults[level.id];
            return (
              <LevelButton
                key={level.id}
                name={level.name}
                detail={typeof detail === 'object' ? detail[windowShape] : detail}
                isFinished={bestResult !== undefined}
                bestResult={bestResult === undefined ? undefined : formatBestResult?.(bestResult)}
                levelColors={levelColors}
                isSelected={level.id === selectedLevel.id}
                onPress={() => onPickLevel(level)}
              />
            );
          })}
          {/* Keeps the buttons of a short last row as wide as the others. */}
          {Array.from({ length: columns - rowLevels.length }, (_, space) => (
            <View key={space} style={styles.emptySpace} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  levels: { gap: spaceUnit * 2 },
  row: { flexDirection: 'row', gap: spaceUnit * 2 },
  emptySpace: { flex: 1 },
});
