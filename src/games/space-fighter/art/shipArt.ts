import { colors } from '@/shared/theme/theme';

import type { Art } from './art.types';
import { circle, fill, line } from './shapes';

/** The rocket ship with its smiling pilot. */
export const shipArt: Art = {
  width: 60,
  height: 76,
  shapes: [
    fill('M25 58Q24 68 30 74Q36 68 35 58Z', '#FFD23F'),
    fill('M28 58Q27.5 64 30 68Q32.5 64 32 58Z', colors.surface),
    fill('M20 30L3 48V58L22 54ZM40 30L57 48V58L38 54Z', '#11719F'),
    fill('M20 28L3 45V53L22 49ZM40 28L57 45V53L38 49Z', '#2FA8E6'),
    line('M3 36V52M57 36V52', 5, '#F0433A'),
    fill('M30 2Q17 14 17 38Q17 52 22 60H38Q43 52 43 38Q43 14 30 2Z', '#C6CBE6'),
    fill('M30 2Q17 14 17 36Q17 48 22 56H38Q43 48 43 36Q43 14 30 2Z', '#FFFDF8'),
    fill('M30 2Q24 7.5 20.7 16H39.3Q36 7.5 30 2Z', '#F0433A'),
    circle(30, 33, 11.5, colors.ink),
    circle(30, 33, 9.5, '#FFD23F'),
    circle(26.5, 31, 1.8, colors.ink),
    circle(33.5, 31, 1.8, colors.ink),
    line('M26 35.5Q30 40 34 35.5', 1.9),
  ],
};
