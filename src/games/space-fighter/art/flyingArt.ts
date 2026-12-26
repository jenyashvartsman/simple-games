import { colors } from '@/shared/theme/theme';

import type { Art } from './art.types';
import { circle, fill, line } from './shapes';

const size = { width: 60, height: 60 };

export const gooArt: Art = {
  ...size,
  shapes: [
    circle(30, 30, 28, '#3DBE6B'),
    fill('M30 58A28 28 0 0 0 58 30A32 30 0 0 1 2 34A28 28 0 0 0 30 58Z', '#27894A'),
    circle(20, 19, 6, '#D6F7E0'),
  ],
};

const starEdge =
  'M30 8L37.1 22.3L52.8 24.6L41.4 35.7L44.1 51.4L30 44L15.9 51.4L18.6 35.7L7.2 24.6L22.9 22.3Z';
const starFace =
  'M30 5L37.1 19.3L52.8 21.6L41.4 32.7L44.1 48.4L30 41L15.9 48.4L18.6 32.7L7.2 21.6L22.9 19.3Z';

/** The Star a Ship can catch. */
export const starArt: Art = {
  ...size,
  shapes: [
    fill(starEdge, '#D9A514'),
    line(starEdge, 8, '#D9A514'),
    fill(starFace, '#FFD23F'),
    line(starFace, 8, '#FFD23F'),
    circle(24, 27, 2.8, colors.ink),
    circle(36, 27, 2.8, colors.ink),
    line('M25 33Q30 38.25 35 33', 2.8),
  ],
};

/** In front of the Life Bar. */
export const heartArt: Art = {
  ...size,
  shapes: [
    fill(
      'M30 54C8 38 3 28 3 19A13.5 13.5 0 0 1 30 15A13.5 13.5 0 0 1 57 19C57 28 52 38 30 54Z',
      '#F0433A',
    ),
    line('M12 20Q12 13 18 12', 5, '#FF9CC6'),
  ],
};

/** What a zapped Alien leaves for a moment. */
export const burstArt: Art = {
  ...size,
  shapes: [
    fill(
      'M30 1L36.1 15.3L50.5 9.5L44.7 23.9L59 30L44.7 36.1L50.5 50.5L36.1 44.7L30 59L23.9 44.7L9.5 50.5L15.3 36.1L1 30L15.3 23.9L9.5 9.5L23.9 15.3Z',
      '#FFD23F',
    ),
    fill(
      'M30 13L33.6 21.4L42 18L38.6 26.4L47 30L38.6 33.6L42 42L33.6 38.6L30 47L26.4 38.6L18 42L21.4 33.6L13 30L21.4 26.4L18 18L26.4 21.4Z',
      colors.surface,
    ),
  ],
};
