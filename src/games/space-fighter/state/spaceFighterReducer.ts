import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { Wave } from '../waves/wave.types';

/** What the texts and buttons show. The moving Sky itself is not kept here. */
export type SpaceFighterSession = {
  /** Every Wave in the Play Session, in order. */
  waves: readonly Wave[];
  /** The Wave the child plays, counted from 0. */
  waveIndex: number;
  /** Which window the Wave was made for. */
  windowShape: WindowShape;
  /** The Ship waits or flies, or no Aliens are left. */
  stage: 'waiting' | 'flying' | 'cleared';
  aliensLeft: number;
  bumps: number;
};

export type SpaceFighterAction =
  | ({ type: 'openWave' } & Pick<
      SpaceFighterSession,
      'waves' | 'waveIndex' | 'windowShape' | 'aliensLeft'
    >)
  | { type: 'startWave' }
  | { type: 'zapAliens'; aliensLeft: number }
  | { type: 'bumpShip'; bumps: number };

export function isLastWave({ waves, waveIndex }: SpaceFighterSession): boolean {
  return waveIndex === waves.length - 1;
}

export function spaceFighterReducer(
  session: SpaceFighterSession,
  action: SpaceFighterAction,
): SpaceFighterSession {
  switch (action.type) {
    case 'openWave': {
      const { waves, waveIndex, windowShape, aliensLeft } = action;
      return {
        ...session,
        waves,
        waveIndex,
        windowShape,
        aliensLeft,
        stage: 'waiting',
        bumps: 0,
      };
    }
    case 'startWave':
      return { ...session, stage: 'flying' };
    case 'zapAliens': {
      const { aliensLeft } = action;
      return { ...session, aliensLeft, stage: aliensLeft === 0 ? 'cleared' : session.stage };
    }
    case 'bumpShip':
      return { ...session, bumps: action.bumps };
  }
}
