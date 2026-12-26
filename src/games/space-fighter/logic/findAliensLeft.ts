import type { Alien, Sky } from './sky.types';

export function findAliensLeft({ aliens }: Sky): Alien[] {
  return aliens.filter(({ hits }) => hits > 0);
}
