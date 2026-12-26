import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

import { EndButtons } from '@/shared/game-layout/EndButtons';
import { GameButton } from '@/shared/game-layout/GameButton';
import { GameLayout } from '@/shared/game-layout/GameLayout';
import { GameMessage } from '@/shared/game-layout/GameMessage';
import { colors } from '@/shared/theme/theme';

import type { PlayProps } from '../../game.types';
import { findBoardSize } from '../blockSwapLevels';
import { blockSwapText } from '../blockSwapText';
import { useBlockSwapSession } from '../state/useBlockSwapSession';
import { Board } from './Board';
import { useBlockSwapLayout } from './useBlockSwapLayout';

export function BlockSwapPlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const boardSize = findBoardSize(level);
  const session = useBlockSwapSession(boardSize, onFinish);
  const { board, pickedPosition, moves, isSolved } = session;
  const [isBlockHeld, setIsBlockHeld] = useState(false);
  const { layout, boardLayout } = useBlockSwapLayout(boardSize);

  const { play, solved } = blockSwapText;
  const whatToDo = pickedPosition === null ? play.dragOrTap : play.tapTouching;
  const announcement = isSolved ? `${solved.title} ${solved.result(moves)}` : whatToDo;

  // Android and browsers announce the message by themselves; iPhones do not.
  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    AccessibilityInfo.announceForAccessibilityWithOptions(announcement, { queue: true });
  }, [announcement]);

  return (
    <GameLayout
      layout={layout}
      backgroundColor={colors.ink}
      topBar={{ status: play.moves(moves), onStop }}
      isTouched={isBlockHeld}
      message={
        isSolved ? (
          <GameMessage layout={layout} title={solved.title} text={solved.result(moves)} isCheer />
        ) : (
          <GameMessage
            layout={layout}
            title={whatToDo}
            text={layout.message.isTitleOnly ? undefined : play.goal}
          />
        )
      }
      buttons={
        isSolved ? (
          <EndButtons
            layout={layout}
            nextLabel={nextLevel ? solved.nextLevel(nextLevel.name) : solved.allGames}
            onNext={nextLevel ? onNextLevel : onAllGames}
            againLabel={solved.playAgain}
            onAgain={session.playAgain}
          />
        ) : (
          <GameButton
            layout={layout}
            label={play.startOver}
            backgroundColor={colors.board}
            onPress={session.startOver}
          />
        )
      }
    >
      <Board
        board={board}
        pickedPosition={pickedPosition}
        isSolved={isSolved}
        layout={boardLayout}
        onTapBlock={session.tapBlock}
        onStartDrag={session.putDownBlock}
        onDragBlock={session.dragBlock}
        onHold={setIsBlockHeld}
      />
    </GameLayout>
  );
}
