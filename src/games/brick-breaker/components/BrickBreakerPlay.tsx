import { StackedGameLayout } from '@/shared/game-layout/StackedGameLayout';
import { useGameLayout } from '@/shared/game-layout/useGameLayout';

import type { PlayProps } from '../../game.types';
import { brickBreakerColors } from '../brickBreakerColors';

/** Temporary: Task 034 makes the game playable. */
export function BrickBreakerPlay({ level, onStop }: PlayProps) {
  return (
    <StackedGameLayout
      layout={useGameLayout()}
      backgroundColor={brickBreakerColors.background}
      topBar={{ status: level.name, onStop }}
    >
      {null}
    </StackedGameLayout>
  );
}
