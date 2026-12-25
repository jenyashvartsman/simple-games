import { useEffect, useEffectEvent, useReducer } from 'react';

import type { Result } from '../../game.types';
import type { StandPlace } from '../logic/findRingPlace';
import { isTowerMoved } from '../logic/isTowerMoved';
import type { Peg } from '../logic/tower.types';
import { hanoiTowerReducer, startSession } from './hanoiTowerReducer';

/** One Play Session of Hanoi Tower. */
export function useHanoiTowerSession(ringCount: number, onFinish: (result: Result) => void) {
  const [session, dispatch] = useReducer(hanoiTowerReducer, ringCount, startSession);
  const { tower, moves } = session;
  const isMoved = isTowerMoved(tower);

  const finish = useEffectEvent(() => onFinish(moves));
  // Runs once per moved Tower: Play again puts it back on the first Peg.
  useEffect(() => {
    if (isMoved) finish();
  }, [isMoved]);

  return {
    ...session,
    isMoved,
    pickUpRing: (peg: Peg) => dispatch({ type: 'pickUpRing', peg }),
    dragRing: (place: StandPlace) => dispatch({ type: 'dragRing', place }),
    putRing: (peg: Peg) => dispatch({ type: 'putRing', peg }),
    keepRingUp: () => dispatch({ type: 'keepRingUp' }),
    putRingBack: () => dispatch({ type: 'putRingBack' }),
    tapPeg: (peg: Peg) => dispatch({ type: 'tapPeg', peg }),
    giveHint: () => dispatch({ type: 'giveHint' }),
    startOver: () => dispatch({ type: 'startOver' }),
  };
}

export type HanoiTowerPlaySession = ReturnType<typeof useHanoiTowerSession>;
