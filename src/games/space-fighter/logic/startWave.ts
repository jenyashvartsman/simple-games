import type { Sky } from './sky.types';

export function startWave(sky: Sky): Sky {
  return { ...sky, isStarted: true };
}
