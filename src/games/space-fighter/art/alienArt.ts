import { colors } from '@/shared/theme/theme';

import type { AlienColor } from '../logic/sky.types';
import type { Art } from './art.types';
import { circle, eye, fill, line, oval } from './shapes';

const size = { width: 60, height: 60 };

const redAlien: Art = {
  ...size,
  shapes: [
    line('M22 16L16 6M38 16L44 6', 4, '#B92A22'),
    circle(16, 6, 4.5, '#FFD23F'),
    circle(44, 6, 4.5, '#FFD23F'),
    oval(20, 53, 7, 4.5, '#B92A22'),
    oval(40, 53, 7, 4.5, '#B92A22'),
    circle(30, 34, 21, '#B92A22'),
    fill('M9 32a21 21 0 0 1 42 0a21 18.5 0 0 1-42 0Z', '#F0433A'),
    ...eye(21, 30, 7),
    ...eye(39, 30, 7),
    line('M24 40Q30 46.3 36 40', 2.8),
  ],
};

const yellowAlien: Art = {
  ...size,
  shapes: [
    fill('M15 32a15 17 0 0 1 30 0Z', '#BFE9FF'),
    circle(30, 25, 10.5, '#3DBE6B'),
    ...eye(25.5, 23, 4.2),
    ...eye(34.5, 23, 4.2),
    oval(30, 39, 27, 12, '#D9A514'),
    oval(30, 36, 27, 10.5, '#FFD23F'),
    circle(13, 36, 3, colors.ink),
    circle(24.5, 39.5, 3, colors.ink),
    circle(35.5, 39.5, 3, colors.ink),
    circle(47, 36, 3, colors.ink),
    line('M20 49L17 55M40 49L43 55', 4, '#D9A514'),
  ],
};

const blueAlien: Art = {
  ...size,
  shapes: [
    line('M14 40Q10 47 14 55M25 42Q21 49 25 56M35 42Q39 49 35 56M46 40Q50 47 46 55', 6, '#11719F'),
    fill(
      'M7 42V28a23 22 0 0 1 46 0V42Q53 47 47 46Q41 42 35.5 46Q30 49 24.5 46Q19 42 13 46Q7 47 7 42Z',
      '#11719F',
    ),
    fill(
      'M7 38V28a23 22 0 0 1 46 0V38Q53 43 47 42Q41 38 35.5 42Q30 45 24.5 42Q19 38 13 42Q7 43 7 38Z',
      '#2FA8E6',
    ),
    ...eye(21, 25, 7),
    ...eye(39, 25, 7),
    line('M25 33Q30 38.25 35 33', 2.8),
  ],
};

const greenAlien: Art = {
  ...size,
  shapes: [
    line('M30 14V5', 4, '#27894A'),
    circle(30, 5, 4.5, '#FF9CC6'),
    line('M8 36L2 28M52 36L58 28', 5, '#27894A'),
    fill('M8 32a22 20 0 0 1 44 0V50Q52 56 46 56H14Q8 56 8 50Z', '#27894A'),
    fill('M8 32a22 20 0 0 1 44 0V46Q52 52 46 52H14Q8 52 8 46Z', '#3DBE6B'),
    ...eye(30, 29, 11.5),
    line('M24 44Q30 50.3 36 44', 2.8),
  ],
};

const pinkAlien: Art = {
  ...size,
  shapes: [
    fill('M12 28L7 7Q18 8 25 17ZM48 28L53 7Q42 8 35 17Z', '#D96A9C'),
    fill('M9 34Q9 14 30 14Q51 14 51 34Q51 56 30 56Q9 56 9 34Z', '#D96A9C'),
    fill('M9 32Q9 14 30 14Q51 14 51 32Q51 52 30 52Q9 52 9 32Z', '#FF9CC6'),
    ...eye(21, 29, 7),
    ...eye(39, 29, 7),
    fill('M22 39Q30 48 38 39Z', colors.ink),
    line('M22 39Q30 48 38 39Z', 2.5),
    fill('M27 39.5H33V43H27Z', colors.surface),
  ],
};

export const alienArt: Readonly<Record<AlienColor, Art>> = {
  red: redAlien,
  yellow: yellowAlien,
  blue: blueAlien,
  green: greenAlien,
  pink: pinkAlien,
};

export const bigAlienArt: Art = {
  width: 80,
  height: 74,
  shapes: [
    line('M24 20L16 5M56 20L64 5', 5, '#5E2A8C'),
    circle(16, 6, 5.5, '#3DBE6B'),
    circle(64, 6, 5.5, '#3DBE6B'),
    fill('M13 46a27 32 0 0 1 54 0Z', '#8E4BD0'),
    fill('M13 46a27 32 0 0 1 30-31.8a27 32 0 0 0-19 31.8Z', '#A86BE4'),
    ...eye(26, 33, 7),
    ...eye(54, 33, 7),
    ...eye(40, 28, 8),
    line('M33 42Q40 49.35 47 42', 3),
    oval(40, 58, 38, 15, '#B92A22'),
    oval(40, 54, 38, 13.5, '#F0433A'),
    line('M8 50a38 13.5 0 0 1 28-9.3', 3, '#FF8A7A'),
    circle(12, 54, 4, '#FFD23F'),
    circle(26, 60, 4, '#FFD23F'),
    circle(40, 62, 4, '#FFD23F'),
    circle(54, 60, 4, '#FFD23F'),
    circle(68, 54, 4, '#FFD23F'),
  ],
};
