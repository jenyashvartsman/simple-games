import type { Sky } from './sky.types';

const topSpeed = 420;
const maxTilt = 16;

/** Moves the Ship toward where the child steers it. It leans into the turn. */
export function flyShip(sky: Sky, seconds: number): Sky {
  const { shipX, shipTargetX, shipTilt } = sky;
  const farthest = topSpeed * seconds;
  const wanted = (shipTargetX - shipX) * Math.min(1, seconds * 18);
  const x = shipX + Math.max(-farthest, Math.min(farthest, wanted));
  const lean = Math.max(-maxTilt, Math.min(maxTilt, ((x - shipX) / seconds) * 0.14));
  return {
    ...sky,
    shipX: x,
    shipTilt: shipTilt + (lean - shipTilt) * Math.min(1, seconds * 12),
    starPowerLeft: Math.max(0, sky.starPowerLeft - seconds),
    dizzyLeft: Math.max(0, sky.dizzyLeft - seconds),
    safeLeft: Math.max(0, sky.safeLeft - seconds),
  };
}
