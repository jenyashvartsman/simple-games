import { useEffect } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

import { EndButtons } from '@/shared/game-layout/EndButtons';
import { GameButton } from '@/shared/game-layout/GameButton';
import { GameLayout } from '@/shared/game-layout/GameLayout';
import { GameMessage } from '@/shared/game-layout/GameMessage';
import { useWindowShape } from '@/shared/theme/useWindowShape';

import type { PlayProps } from '../../game.types';
import { gardenMazeColors } from '../gardenMazeColors';
import { findMazeSize } from '../gardenMazeLevels';
import { gardenMazeText } from '../gardenMazeText';
import { useGardenMazeSession } from '../state/useGardenMazeSession';
import { Maze } from './Maze';
import { useGardenMazeLayout } from './useGardenMazeLayout';

export function GardenMazePlay({
  level,
  nextLevel,
  onFinish,
  onNextLevel,
  onStop,
  onAllGames,
}: PlayProps) {
  const { maze, trail, isFound, step, startOver, playAgain } = useGardenMazeSession(
    findMazeSize(level, useWindowShape()),
    onFinish,
  );
  const { layout, mazeLayout } = useGardenMazeLayout(maze.size);
  const { play, found } = gardenMazeText;

  // Android and browsers announce the message by themselves; iPhones do not.
  useEffect(() => {
    if (Platform.OS !== 'ios' || !isFound) return;
    AccessibilityInfo.announceForAccessibilityWithOptions(gardenMazeText.found.title, {
      queue: true,
    });
  }, [isFound]);

  return (
    <GameLayout
      layout={layout}
      backgroundColor={gardenMazeColors.night}
      topBar={{ status: level.name, onStop }}
      message={
        isFound ? (
          <GameMessage layout={layout} title={found.title} isCheer />
        ) : (
          <GameMessage layout={layout} title={play.title} text={play.howToMove} />
        )
      }
      buttons={
        isFound ? (
          <EndButtons
            layout={layout}
            nextLabel={nextLevel ? found.nextLevel(nextLevel.name) : found.allGames}
            onNext={nextLevel ? onNextLevel : onAllGames}
            againLabel={found.playAgain}
            onAgain={playAgain}
          />
        ) : (
          <GameButton
            layout={layout}
            label={play.startOver}
            backgroundColor={gardenMazeColors.startOverButton}
            onPress={startOver}
          />
        )
      }
    >
      <Maze maze={maze} trail={trail} isFound={isFound} layout={mazeLayout} onStep={step} />
    </GameLayout>
  );
}
