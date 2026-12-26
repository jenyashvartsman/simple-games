import { StackedGameLayout } from '@/shared/game-layout/StackedGameLayout';
import { useGameLayout } from '@/shared/game-layout/useGameLayout';

import type { PlayProps } from '../../game.types';
import { spaceFighterColors } from '../spaceFighterColors';

/** Temporary: Task 038 makes the game playable. */
export function SpaceFighterPlay({ level, onStop }: PlayProps) {
  return (
    <StackedGameLayout
      layout={useGameLayout()}
      backgroundColor={spaceFighterColors.background}
      topBar={{ status: level.name, onStop }}
    >
      {null}
    </StackedGameLayout>
  );
}
