import type { Brush, Point, Stamp } from '@/shared/canvas/brush.types';
import { colors } from '@/shared/theme/theme';

import { alienArt, bigAlienArt } from '../art/alienArt';
import type { Art } from '../art/art.types';
import { burstArt, gooArt, heartArt, starArt } from '../art/flyingArt';
import { circle } from '../art/shapes';
import { shipArt } from '../art/shipArt';
import { skyStars } from '../art/smallStars';
import { findAlienPlace, type AlienPlace } from '../logic/findAlienPlace';
import { fullLife, skyMeasures, type Alien, type BigAlien, type Sky } from '../logic/sky.types';
import { spaceFighterColors } from '../spaceFighterColors';

/** How much of its height the background drifts down per second. */
const driftSpeed = 0.035;

/** In units of the Sky, which has other measures on wide windows. */
const zapLength = 6;
const gooSize = { tall: 5.5, wide: 5 };
const starSize = { tall: 12, wide: 11 };

/** In px. */
const barHeight = 10;

const toStamp = ({ width, height, shapes }: Art): Stamp => ({
  width,
  height,
  paint: (brush) =>
    shapes.forEach(({ path, color, lineWidth }) =>
      lineWidth === undefined
        ? brush.fillPath(path, color)
        : brush.drawPath(path, lineWidth, color),
    ),
});

const alienStamps = {
  red: toStamp(alienArt.red),
  yellow: toStamp(alienArt.yellow),
  blue: toStamp(alienArt.blue),
  green: toStamp(alienArt.green),
  pink: toStamp(alienArt.pink),
  big: toStamp(bigAlienArt),
} as const;
const shipStamp = toStamp(shipArt);
const gooStamp = toStamp(gooArt);
const starStamp = toStamp(starArt);
const burstStamp = toStamp(burstArt);
const heartStamp = toStamp(heartArt);

const smallStarsStamp: Stamp = {
  width: 400,
  height: 800,
  paint: (brush) =>
    skyStars.forEach(([x, y, radius, color, opacity]) =>
      brush.paintAt({ x, y, opacity }, () => brush.fillCircle({ x: 0, y: 0 }, radius, color)),
    ),
};

const planetStamp = toStamp({
  width: 300,
  height: 200,
  shapes: [
    circle(230, 190, 110, '#182262'),
    { path: 'M230 80A110 110 0 0 0 125 222A124 124 0 0 1 230 80Z', color: '#202D7C' },
    circle(205, 150, 13, '#111A50'),
    circle(258, 172, 20, '#111A50'),
    {
      path: 'M67 226.6A168 24 -14 1 0 393 145.4A168 24 -14 1 0 67 226.6Z',
      color: '#2F3F9E',
      lineWidth: 8,
    },
  ],
});

type Background = {
  /** In px. */
  width: number;
  height: number;
  /** How far the small stars have drifted down, in heights. */
  drift: number;
};

/** Small stars, and a dim planet in the bottom right corner. */
export function paintBackground(brush: Brush, { width, height, drift }: Background) {
  const starsScale = height / smallStarsStamp.height;
  for (let y = ((drift % 1) - 1) * height; y < height; y += height) {
    for (let x = 0; x < width; x += smallStarsStamp.width * starsScale) {
      brush.paintAt({ x, y, scale: starsScale }, () => brush.paintStamp(smallStarsStamp));
    }
  }
  const planetHeight = height * (width > height ? 0.46 : 0.3);
  const scale = planetHeight / planetStamp.height;
  brush.paintAt({ x: width - planetStamp.width * scale, y: height - planetHeight, scale }, () =>
    brush.paintStamp(planetStamp),
  );
}

type SkyPainting = {
  sky: Sky;
  /** Px per unit of the Sky. */
  scale: number;
  /** For reduced motion: only what is part of the game moves. */
  isCalm: boolean;
};

/** Everything in the Sky, from back to front. */
export function paintSky(brush: Brush, painting: SkyPainting) {
  const { sky, scale, isCalm } = painting;
  const { height, shipY, shipSize } = skyMeasures[sky.windowShape];
  paintBackground(brush, {
    width: sky.width * scale,
    height: height * scale,
    drift: isCalm ? 0 : sky.time * driftSpeed,
  });

  sky.aliens.filter(({ hits }) => hits > 0).forEach((alien) => paintAlien(brush, painting, alien));

  const paint = (stamp: Stamp, place: Point, size: number, look: StampLook = {}) =>
    paintStampAt(brush, scale, stamp, place, size, look);
  sky.goo.forEach((goo) => paint(gooStamp, goo, gooSize[sky.windowShape]));
  sky.stars.forEach((star) => paint(starStamp, star, starSize[sky.windowShape]));
  sky.zaps.forEach(({ x, y, angle }) => {
    const length = zapLength * scale;
    const width = length / 3.4;
    const box = { left: -width / 2, top: -length / 2, width, height: length };
    brush.paintAt({ x: x * scale, y: y * scale, turn: (angle * 180) / Math.PI }, () =>
      brush.fillBox(box, width / 2, spaceFighterColors.zap),
    );
  });
  sky.bursts.forEach((burst) =>
    paint(burstStamp, burst, burst.size * (1.15 - burst.life * 0.5), {
      opacity: Math.min(1, burst.life * 1.6),
    }),
  );

  const ship = { x: sky.shipX, y: shipY };
  if (sky.starPowerLeft > 0) paintStarPower(brush, scale, ship, shipSize * 0.775);
  paint(shipStamp, ship, shipSize * 1.27, isCalm ? {} : findShipLook(sky));
  paintLifeBar(brush, painting);
}

/** A heart and the parts of the Life Bar, in the bottom left corner, below the Ship. */
function paintLifeBar(brush: Brush, { sky, scale, isCalm }: SkyPainting) {
  const { full, empty } = spaceFighterColors.lifeBar;
  const skyHeight = skyMeasures[sky.windowShape].height * scale;
  // On short windows there is little room below the Ship.
  const height = Math.min(16, scale * 4.5);
  const heartSize = height * 1.5 * (sky.dizzyLeft > 0 && !isCalm ? 1.3 : 1);
  const middleY = skyHeight - Math.min(20, scale * 4.2);
  const heartX = 26;
  const heartScale = heartSize / heartStamp.height;
  brush.paintAt({ x: heartX - heartSize / 2, y: middleY - heartSize / 2, scale: heartScale }, () =>
    brush.paintStamp(heartStamp),
  );

  const width = height * 1.5;
  for (let part = 0; part < fullLife; part++) {
    const left = heartX + height + part * (width + 3);
    const isFull = part < sky.lifeLeft;
    // Empty parts are also slimmer, so the bar does not depend on color.
    const partHeight = isFull ? height : height * 0.4;
    const box = { left, top: middleY - partHeight / 2, width, height: partHeight };
    brush.fillBox(box, partHeight * 0.3, isFull ? full : empty);
  }
}

type StampLook = { turn?: number; opacity?: number };

/** Paints a drawing with its middle at a place in the Sky. Its size is its height, in units. */
function paintStampAt(
  brush: Brush,
  scale: number,
  stamp: Stamp,
  { x, y }: Point,
  size: number,
  look: StampLook = {},
) {
  brush.paintAt({ ...look, x: x * scale, y: y * scale, scale: (size * scale) / stamp.height }, () =>
    brush.paintAt({ x: -stamp.width / 2, y: -stamp.height / 2 }, () => brush.paintStamp(stamp)),
  );
}

/** A dizzy Ship wobbles. As long as nothing can bump it after that, it blinks. */
function findShipLook({ dizzyLeft, safeLeft, shipTilt }: Sky): StampLook {
  if (dizzyLeft > 0) return { turn: Math.sin(dizzyLeft * 22) * 24 };
  const isFaded = Math.floor(safeLeft * 7) % 2 === 1;
  return { turn: shipTilt, opacity: isFaded ? 0.45 : 1 };
}

function paintAlien(brush: Brush, painting: SkyPainting, alien: Alien) {
  const { sky, scale } = painting;
  const stamp = alienStamps[alien.color];
  const place = findAlienPlace(sky, alien);
  const size = place.size * (alien.hurtTime > 0 ? 0.9 : 1);
  // The size of the Big Alien is its width.
  paintStampAt(brush, scale, stamp, place, (size * stamp.height) / stamp.width);
  if (alien.color === 'big') paintBigAlienBar(brush, painting, alien);
  else if (alien.hits > 1) paintHelmet(brush, scale, { ...place, size });
}

/** How many hits the Big Alien still takes. */
function paintBigAlienBar(brush: Brush, { sky, scale }: SkyPainting, { hits, allHits }: BigAlien) {
  const { left: leftColor, gone } = spaceFighterColors.bigAlienBar;
  const width = Math.min(280, sky.width * scale * 0.34);
  const box = {
    left: (sky.width * scale - width) / 2,
    top: skyMeasures[sky.windowShape].height * scale * 0.017,
    height: barHeight,
  };
  brush.fillBox({ ...box, width }, barHeight / 2, gone);
  // Never narrower than its round ends.
  const leftWidth = Math.max(barHeight, (width * hits) / allHits);
  brush.fillBox({ ...box, width: leftWidth }, barHeight / 2, leftColor);
}

/** A glass ball around an Alien, with a glint. */
function paintHelmet(brush: Brush, scale: number, { x, y, size }: AlienPlace) {
  const { edge, glass, glint } = spaceFighterColors.helmet;
  const radius = size * 0.57 * scale;
  const middle = { x: x * scale, y: y * scale };
  paintSeeThroughCircle(brush, middle, radius, glass, 0.22);
  const glintPlace = { x: middle.x - radius * 0.36, y: middle.y - radius * 0.48 };
  paintSeeThroughCircle(brush, glintPlace, radius * 0.18, glint, 0.75);
  paintRing(brush, middle, radius, Math.min(2, radius * 0.12), edge);
}

function paintStarPower(brush: Brush, scale: number, { x, y }: Point, size: number) {
  const middle = { x: x * scale, y: y * scale };
  paintSeeThroughCircle(brush, middle, size * scale, spaceFighterColors.starPower, 0.2);
  paintRing(brush, middle, size * scale, 4, spaceFighterColors.starPower);
}

function paintSeeThroughCircle(
  brush: Brush,
  middle: Point,
  radius: number,
  color: string,
  opacity: number,
) {
  brush.paintAt({ ...middle, opacity }, () => brush.fillCircle({ x: 0, y: 0 }, radius, color));
}

const ringRadius = 10;
const ringPath = circle(0, 0, ringRadius, colors.surface).path;

/** A thin circle, with its line inside the radius. All are in px. */
function paintRing(brush: Brush, middle: Point, radius: number, lineWidth: number, color: string) {
  const scale = (radius - lineWidth / 2) / ringRadius;
  brush.paintAt({ ...middle, scale }, () => brush.drawPath(ringPath, lineWidth / scale, color));
}
