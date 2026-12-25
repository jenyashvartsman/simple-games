import type { HiddenPicture } from '../hidden-pictures/hiddenPicture.types';
import { noDotsJoined, type JoinedDots, type Point } from '../logic/dot.types';
import { drawThroughDots } from '../logic/drawThroughDots';
import { isPictureFound } from '../logic/isPictureFound';
import { joinNextDot } from '../logic/joinNextDot';
import { tapDot } from '../logic/tapDot';

export type ConnectTheDotsSession = {
  /** Every Hidden Picture of the Play Session, in order. */
  hiddenPictures: readonly HiddenPicture[];
  /** The Hidden Picture the child is working on, counted from 0. */
  pictureIndex: number;
  joined: JoinedDots;
  /** Where the finger is while it draws. */
  finger: Point | null;
};

export type ConnectTheDotsAction =
  | { type: 'touchSheet'; point: Point }
  | { type: 'moveFinger'; point: Point }
  | { type: 'liftFinger' }
  | { type: 'joinNextDot' }
  | { type: 'giveHint' }
  | { type: 'doAgain' }
  | { type: 'nextPicture' }
  | { type: 'playAgain'; newHiddenPictures: readonly HiddenPicture[] };

const nothingJoined = { joined: noDotsJoined, finger: null } as const;

export function startSession(hiddenPictures: readonly HiddenPicture[]): ConnectTheDotsSession {
  return { hiddenPictures, pictureIndex: 0, ...nothingJoined };
}

export function isLastPicture({ hiddenPictures, pictureIndex }: ConnectTheDotsSession): boolean {
  return pictureIndex === hiddenPictures.length - 1;
}

export function isCurrentPictureFound(session: ConnectTheDotsSession): boolean {
  return isPictureFound(session.hiddenPictures[session.pictureIndex].dots, session.joined);
}

export function connectTheDotsReducer(
  session: ConnectTheDotsSession,
  action: ConnectTheDotsAction,
): ConnectTheDotsSession {
  const { hiddenPictures, pictureIndex, joined, finger } = session;
  const { dots } = hiddenPictures[pictureIndex];
  const isFound = isCurrentPictureFound(session);

  switch (action.type) {
    case 'touchSheet':
      if (isFound) return session;
      return { ...session, joined: tapDot(dots, joined, action.point), finger: action.point };
    case 'moveFinger':
      if (isFound || !finger) return session;
      return {
        ...session,
        joined: drawThroughDots(dots, joined, finger, action.point),
        finger: action.point,
      };
    case 'liftFinger':
      return finger ? { ...session, finger: null } : session;
    case 'joinNextDot':
      return { ...session, joined: joinNextDot(dots, joined) };
    case 'giveHint':
      return isFound ? session : { ...session, joined: { ...joined, isHinted: true } };
    case 'doAgain':
      return { ...session, ...nothingJoined };
    case 'nextPicture':
      // A quick second tap must not skip a Hidden Picture.
      if (!isFound || isLastPicture(session)) return session;
      return { ...session, ...nothingJoined, pictureIndex: pictureIndex + 1 };
    case 'playAgain':
      return startSession(action.newHiddenPictures);
  }
}
