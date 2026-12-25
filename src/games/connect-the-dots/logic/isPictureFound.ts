import type { Dot, JoinedDots } from './dot.types';

/** True when every Dot is joined. */
export function isPictureFound(dots: readonly Dot[], { joinedCount }: JoinedDots): boolean {
  return joinedCount === dots.length;
}
