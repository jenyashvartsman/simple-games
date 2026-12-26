import type { ComponentRef } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';

import type { DraggedPiece, Puzzle } from '../logic/puzzle.types';
import { makeTheNumberColors } from '../makeTheNumberColors';
import { makeTheNumberText } from '../makeTheNumberText';
import { NumberTile } from './NumberTile';
import type { MakeTheNumberLayout } from './useMakeTheNumberLayout';

type NumberTilesProps = {
  puzzle: Puzzle;
  tilesLayout: MakeTheNumberLayout['tiles'];
  draggedPiece: DraggedPiece | null;
  /** Called with the button of each Number, or null once it is gone. */
  onNumberButton: (number: number, button: ComponentRef<typeof View> | null) => void;
  onPlace: (number: number) => void;
  onGrab: (piece: DraggedPiece, event: GestureResponderEvent) => boolean;
};

/** The Numbers to pick from. One that is in the Answer leaves a faded gap. */
export function NumberTiles({
  puzzle,
  tilesLayout,
  draggedPiece,
  onNumberButton,
  onPlace,
  onGrab,
}: NumberTilesProps) {
  const { numbers, answer } = puzzle;
  const { tilesPerRow, tileSize, gap } = tilesLayout;
  const { numbers: groupLabel, number: numberLabel } = makeTheNumberText.play;

  const rows = Array.from({ length: Math.ceil(numbers.length / tilesPerRow) }, (_, row) =>
    numbers.slice(row * tilesPerRow, (row + 1) * tilesPerRow),
  );

  return (
    <View role="group" aria-label={groupLabel} style={{ marginVertical: -gap / 2 }}>
      {rows.map((rowNumbers) => (
        <View key={rowNumbers[0]} style={styles.row}>
          {rowNumbers.map((number) =>
            answer.numbers.includes(number) ? (
              <View
                key={number}
                style={[
                  styles.usedGap,
                  {
                    width: tileSize,
                    height: tileSize,
                    margin: gap / 2,
                    borderRadius: tileSize * 0.22,
                  },
                ]}
              />
            ) : (
              <NumberTile
                key={number}
                ref={(button) => onNumberButton(number, button)}
                number={number}
                label={numberLabel(number)}
                tileSize={tileSize}
                gap={gap}
                rowGap={gap}
                isDragged={draggedPiece?.type === 'number' && draggedPiece.number === number}
                onPress={() => onPlace(number)}
                onGrab={(event) => onGrab({ type: 'number', number }, event)}
              />
            ),
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center' },
  usedGap: { backgroundColor: makeTheNumberColors.place, opacity: 0.4 },
});
