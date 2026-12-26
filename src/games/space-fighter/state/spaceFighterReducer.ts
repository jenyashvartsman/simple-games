import type { WindowShape } from '@/shared/theme/useWindowShape';

import { fullLife } from '../logic/sky.types';
import type { Wave } from '../waves/wave.types';

/** What the texts and buttons show. The moving Sky itself is not kept here. */
export type SpaceFighterSession = {
  /** Every Wave in the Play Session, in order. */
  waves: readonly Wave[];
  /** The Wave the child plays, counted from 0. */
  waveIndex: number;
  /** Which window the Wave was made for. */
  windowShape: WindowShape;
  /** The Ship waits or flies, no Aliens are left, or the Life Bar is empty. */
  stage: 'waiting' | 'flying' | 'cleared' | 'wornOut';
  aliensLeft: number;
  bumps: number;
  /** Parts of the Life Bar that are still full. */
  lifeLeft: number;
};

export type SpaceFighterAction =
  | ({ type: 'openWave' } & Pick<
      SpaceFighterSession,
      'waves' | 'waveIndex' | 'windowShape' | 'aliensLeft'
    >)
  | { type: 'startWave' }
  | { type: 'zapAliens'; aliensLeft: number }
  | { type: 'changeLife'; bumps: number; lifeLeft: number };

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
        lifeLeft: fullLife,
      };
    }
    case 'startWave':
      return { ...session, stage: 'flying' };
    case 'zapAliens': {
      const { aliensLeft } = action;
      return { ...session, aliensLeft, stage: aliensLeft === 0 ? 'cleared' : session.stage };
    }
    case 'changeLife': {
      const { bumps, lifeLeft } = action;
      return { ...session, bumps, lifeLeft, stage: lifeLeft === 0 ? 'wornOut' : session.stage };
    }
  }
}
