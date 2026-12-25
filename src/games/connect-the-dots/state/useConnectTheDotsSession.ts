import { useEffect, useEffectEvent, useReducer } from 'react';

import type { Result } from '../../game.types';
import type { HiddenPicture } from '../hidden-pictures/hiddenPicture.types';
import type { Point } from '../logic/dot.types';
import { pickHiddenPictures } from '../logic/pickHiddenPictures';
import {
  connectTheDotsReducer,
  isCurrentPictureFound,
  isLastPicture,
  startSession,
} from './connectTheDotsReducer';

/** Only says that the level is finished: Connect the Dots measures nothing. */
const finishedResult: Result = 1;

/** One Play Session of Connect the Dots, with random Hidden Pictures of the level. */
export function useConnectTheDotsSession(
  levelPictures: readonly HiddenPicture[],
  onFinish: (result: Result) => void,
) {
  const [session, dispatch] = useReducer(connectTheDotsReducer, levelPictures, (all) =>
    startSession(pickHiddenPictures(all)),
  );
  const { hiddenPictures, pictureIndex, joined, finger } = session;
  const isFound = isCurrentPictureFound(session);
  const isFinished = isFound && isLastPicture(session);

  const finish = useEffectEvent(() => onFinish(finishedResult));
  // Runs once per Play Session: Play again starts with no Dots joined.
  useEffect(() => {
    if (isFinished) finish();
  }, [isFinished]);

  return {
    hiddenPicture: hiddenPictures[pictureIndex],
    /** Counted from 1. */
    pictureNumber: pictureIndex + 1,
    pictureCount: hiddenPictures.length,
    joined,
    finger,
    isFound,
    isFinished,
    touchSheet: (point: Point) => dispatch({ type: 'touchSheet', point }),
    moveFinger: (point: Point) => dispatch({ type: 'moveFinger', point }),
    liftFinger: () => dispatch({ type: 'liftFinger' }),
    joinNextDot: () => dispatch({ type: 'joinNextDot' }),
    giveHint: () => dispatch({ type: 'giveHint' }),
    doAgain: () => dispatch({ type: 'doAgain' }),
    nextPicture: () => dispatch({ type: 'nextPicture' }),
    playAgain: () =>
      dispatch({ type: 'playAgain', newHiddenPictures: pickHiddenPictures(levelPictures) }),
  };
}
