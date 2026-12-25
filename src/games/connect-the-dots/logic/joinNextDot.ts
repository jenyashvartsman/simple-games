import { noDotsJoined, type Dot, type JoinedDots } from './dot.types';
import { isPictureFound } from './isPictureFound';

/** Joins the Next Dot. This also ends its Hint, and forgets a wrong Dot. */
export function joinNextDot(dots: readonly Dot[], joined: JoinedDots): JoinedDots {
  if (isPictureFound(dots, joined)) return joined;
  return { ...noDotsJoined, joinedCount: joined.joinedCount + 1 };
}
