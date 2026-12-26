import type { Sky } from './sky.types';

export function isWaveCleared({ aliens }: Sky): boolean {
  return aliens.every(({ hits }) => hits <= 0);
}
