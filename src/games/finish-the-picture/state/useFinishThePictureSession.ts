import { useEffect, useEffectEvent, useReducer } from 'react';

import type { Result } from '../../game.types';
import type { Point } from '../logic/drawing.types';
import { pickPictures } from '../logic/pickPictures';
import type { Picture } from '../pictures/picture.types';
import { finishThePictureReducer, isLastPicture, startSession } from './finishThePictureReducer';

/** One Play Session of Finish the Picture, with random Pictures of the level. */
export function useFinishThePictureSession(
  levelPictures: readonly Picture[],
  onFinish: (result: Result) => void,
) {
  const [session, dispatch] = useReducer(finishThePictureReducer, levelPictures, (all) =>
    startSession(pickPictures(all)),
  );
  const { pictures, pictureIndex, lines, isDrawing, stars, bestStars } = session;
  const isFinished = stars !== null && isLastPicture(session);

  const finish = useEffectEvent(() =>
    onFinish(bestStars.reduce<number>((total, pictureStars) => total + pictureStars, 0)),
  );
  // Runs once per Play Session: Play again starts with an empty Missing Half.
  useEffect(() => {
    if (isFinished) finish();
  }, [isFinished]);

  return {
    picture: pictures[pictureIndex],
    /** Counted from 1. */
    pictureNumber: pictureIndex + 1,
    pictureCount: pictures.length,
    lines,
    isDrawing,
    stars,
    isFinished,
    startLine: (point: Point) => dispatch({ type: 'startLine', point }),
    extendLine: (point: Point) => dispatch({ type: 'extendLine', point }),
    endLine: () => dispatch({ type: 'endLine' }),
    undoLine: () => dispatch({ type: 'undoLine' }),
    finishPicture: () => dispatch({ type: 'finishPicture' }),
    drawAgain: () => dispatch({ type: 'drawAgain' }),
    nextPicture: () => dispatch({ type: 'nextPicture' }),
    playAgain: () => dispatch({ type: 'playAgain', newPictures: pickPictures(levelPictures) }),
  };
}
