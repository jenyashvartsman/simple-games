import { buildTower } from '../logic/buildTower';
import { canPutRing } from '../logic/canPutRing';
import { findBestMove } from '../logic/findBestMove';
import type { StandPlace } from '../logic/findRingPlace';
import { findTopRing } from '../logic/findTopRing';
import { isTowerMoved } from '../logic/isTowerMoved';
import { moveRing } from '../logic/moveRing';
import type { Move, Peg, Ring, Tower } from '../logic/tower.types';

export type HanoiTowerSession = {
  tower: Tower;
  moves: number;
  /** The Ring that is off its Peg, dragged or waiting for a tap. */
  pickedUpRing: Ring | null;
  /** Where the picked up Ring is while a finger drags it. */
  draggedTo: StandPlace | null;
  /** The Move a Hint shows, until a Ring is moved. */
  hint: Move | null;
  /** The last Ring was put on a smaller one, and went back. */
  isTooBig: boolean;
};

export type HanoiTowerAction =
  | { type: 'pickUpRing'; peg: Peg }
  | { type: 'dragRing'; place: StandPlace }
  | { type: 'putRing'; peg: Peg }
  | { type: 'keepRingUp' }
  | { type: 'putRingBack' }
  | { type: 'tapPeg'; peg: Peg }
  | { type: 'giveHint' }
  | { type: 'startOver' };

const nothingPickedUp = { pickedUpRing: null, draggedTo: null } as const;

export function startSession(ringCount: number): HanoiTowerSession {
  return {
    tower: buildTower(ringCount),
    moves: 0,
    ...nothingPickedUp,
    hint: null,
    isTooBig: false,
  };
}

export function hanoiTowerReducer(
  session: HanoiTowerSession,
  action: HanoiTowerAction,
): HanoiTowerSession {
  const { tower, pickedUpRing } = session;
  if (action.type === 'startOver') return startSession(tower.length);
  // A quick extra tap must not change a moved Tower.
  if (isTowerMoved(tower)) return session;

  switch (action.type) {
    case 'pickUpRing':
      return pickUpRing(session, action.peg);
    case 'dragRing':
      return pickedUpRing === null ? session : { ...session, draggedTo: action.place };
    case 'putRing':
      return putRing(session, action.peg);
    case 'keepRingUp':
      return { ...session, draggedTo: null };
    case 'putRingBack':
      return { ...session, ...nothingPickedUp };
    case 'tapPeg':
      return pickedUpRing === null ? pickUpRing(session, action.peg) : putRing(session, action.peg);
    case 'giveHint':
      return { ...session, ...nothingPickedUp, hint: findBestMove(tower), isTooBig: false };
  }
}

function pickUpRing(session: HanoiTowerSession, peg: Peg): HanoiTowerSession {
  const topRing = findTopRing(session.tower, peg);
  if (topRing === null) return session;
  return { ...session, pickedUpRing: topRing, draggedTo: null, isTooBig: false };
}

function putRing(session: HanoiTowerSession, peg: Peg): HanoiTowerSession {
  const { tower, moves, pickedUpRing: ring } = session;
  if (ring === null) return session;
  if (!canPutRing(tower, ring, peg)) return { ...session, ...nothingPickedUp, isTooBig: true };
  if (tower[ring] === peg) return { ...session, ...nothingPickedUp };
  return {
    ...session,
    ...nothingPickedUp,
    tower: moveRing(tower, { ring, peg }),
    moves: moves + 1,
    hint: null,
  };
}
