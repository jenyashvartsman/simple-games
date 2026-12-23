import type { Guide } from '../finishThePictureLevels';
import type { Picture } from '../pictures/picture.types';
import { ColoredShapes } from './ColoredShapes';
import { DottedOutlines } from './DottedOutlines';
import { GuideDots } from './GuideDots';
import { MiddleLine } from './MiddleLine';
import { Outlines } from './Outlines';

type HalfPictureProps = { picture: Picture; guide: Guide };

/** The left half, and the Guide on the Missing Half. For use inside an Svg. */
export function HalfPicture({ picture, guide }: HalfPictureProps) {
  const { shapes, lineColor, guideDots = [], startDetails } = picture;

  return (
    <>
      <MiddleLine />
      <ColoredShapes shapes={shapes} />
      {guide === 'dottedLine' && <DottedOutlines shapes={shapes} />}
      {guide === 'dots' && <GuideDots dots={guideDots} />}
      <Outlines shapes={shapes} lineColor={lineColor} />
      {startDetails}
    </>
  );
}
