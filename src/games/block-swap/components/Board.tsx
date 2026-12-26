import { StyleSheet, View } from 'react-native';

import { grabbingCursor, grabCursor } from '@/shared/drag/dragCursor';
import { useDrag } from '@/shared/drag/useDrag';
import { colors } from '@/shared/theme/theme';

import { blockSwapText } from '../blockSwapText';
import { areTouching } from '../logic/areTouching';
import type { Board as BoardState } from '../logic/board.types';
import { findDragTarget, limitDrag, type DragDistance } from '../logic/findDragTarget';
import { Block } from './Block';
import { BlockButton } from './BlockButton';
import type { BoardLayout } from './useBlockSwapLayout';

type BoardProps = {
  board: BoardState;
  pickedPosition: number | null;
  isSolved: boolean;
  layout: BoardLayout;
  onTapBlock: (position: number) => void;
  onStartDrag: () => void;
  onDragBlock: (from: number, to: number) => void;
  onHold: (isHeld: boolean) => void;
};

export function Board({
  board,
  pickedPosition,
  isSolved,
  layout,
  onTapBlock,
  onStartDrag,
  onDragBlock,
  onHold,
}: BoardProps) {
  const { size, blocks } = board;
  const { width, height, padding, borderRadius, cell, block: blockShape } = layout;

  const inPlaces = ({ x, y }: { x: number; y: number }): DragDistance => ({
    columns: x / cell.width,
    rows: y / cell.height,
  });
  const { drag, grab, dragArea } = useDrag<number, number>({
    canDrag: !isSolved,
    findTarget: ({ item: position, by }) => findDragTarget(board, position, inPlaces(by)),
    onStart: onStartDrag,
    onDrop: (from, to) => {
      if (to !== null) onDragBlock(from, to);
    },
    onHold,
  });

  const activePosition = drag ? drag.item : pickedPosition;
  const canSwapWithActive = (position: number) =>
    activePosition === null ||
    activePosition === position ||
    areTouching(board, activePosition, position);

  const findShownPlace = (position: number) => {
    // The Block that would be swapped already moves over, to show what letting go does.
    const shownPosition = drag?.target === position ? drag.item : position;
    const row = Math.floor(shownPosition / size);
    const column = shownPosition % size;
    if (drag?.item !== position) return { row, column };
    const { rows, columns } = limitDrag(board, position, inPlaces(drag.by));
    return { row: row + rows, column: column + columns };
  };

  // Always drawn in the same order, so a Block that moves keeps its place in the list and can slide.
  const blocksById = blocks
    .map((block, position) => ({ ...block, position }))
    .sort((blockA, blockB) => blockA.id - blockB.id);

  return (
    <View
      role="group"
      aria-label={blockSwapText.play.board(size)}
      {...dragArea}
      style={[
        styles.board,
        { width, height, padding, borderRadius },
        !isSolved && (drag ? grabbingCursor : grabCursor),
      ]}
    >
      <View style={styles.grid}>
        <View aria-hidden style={[StyleSheet.absoluteFill, styles.blocks]}>
          {blocksById.map(({ id, color, position }) => (
            <Block
              key={id}
              color={color}
              {...findShownPlace(position)}
              cell={cell}
              shape={blockShape}
              isPicked={position === activePosition}
              isDragged={position === drag?.item}
              isFaded={!canSwapWithActive(position)}
            />
          ))}
        </View>
        {blocks.map(({ color }, position) => (
          <BlockButton
            key={position}
            color={color}
            position={position}
            boardSize={size}
            cell={cell}
            cornerRadius={blockShape.cornerRadius}
            isPicked={position === pickedPosition}
            isDisabled={isSolved}
            isDragging={drag !== null}
            onTap={onTapBlock}
            onGrab={grab}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  board: { backgroundColor: colors.board },
  grid: { flex: 1 },
  blocks: { pointerEvents: 'none' },
});
