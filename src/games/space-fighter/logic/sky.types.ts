import type { WindowShape } from '@/shared/theme/useWindowShape';

/** In the order of the digits and letters in the Wave plans. */
export const alienColors = ['red', 'yellow', 'blue', 'green', 'pink'] as const;
export type AlienColor = (typeof alienColors)[number];

type AnyAlien = {
  /** How many more hits it takes. At 0 it is gone. */
  hits: number;
  /** Seconds it still shows that it was hit. */
  hurtTime: number;
};

export type SmallAlien = AnyAlien & {
  color: AlienColor;
  /** Its place in the Wave, counted from 0, and how many places a row has. */
  column: number;
  columns: number;
  row: number;
  /** Seconds it has been in a Dive, and where it dives to. Null while it is in its place. */
  dive: { time: number; targetX: number } | null;
};

export type BigAlien = AnyAlien & { color: 'big'; allHits: number };

export type Alien = SmallAlien | BigAlien;

export type Point = { x: number; y: number };

/** It flies up, or to one side by an angle. */
export type Zap = Point & { angle: number };

/** What is left of a zapped Alien. It fades as its life goes from 1 to 0. */
export type Burst = Point & { size: number; life: number };

/**
 * Everything in the Sky. Places are measured from the top left, in units of which the Sky is always
 * 200 high, or 130 if it was made for a wide window. Times are in seconds.
 */
export type Sky = {
  windowShape: WindowShape;
  width: number;
  rules: SkyRules;
  isStarted: boolean;
  time: number;
  aliens: readonly Alien[];
  /** The middle of the Ship, and where it is on its way to. */
  shipX: number;
  shipTargetX: number;
  /** In degrees, while it moves sideways. */
  shipTilt: number;
  zaps: readonly Zap[];
  goo: readonly Point[];
  stars: readonly Point[];
  bursts: readonly Burst[];
  untilZap: number;
  untilDive: number;
  untilGoo: number;
  starPowerLeft: number;
  /** After a Bump the Ship does not zap, and nothing can bump it. */
  dizzyLeft: number;
  safeLeft: number;
  bumps: number;
  /** Parts of the Life Bar that are still full. */
  lifeLeft: number;
  /** Aliens gone, which decides when a Star falls. */
  aliensZapped: number;
};

/** What a level decides. Times are in seconds, and places in units of the Sky. */
export type SkyRules = {
  alienSize: number;
  rowDistance: number;
  firstRowY: number;
  timeBetweenZaps: number;
  gooSpeed: number;
  /** Null if only the Big Alien drops Goo. */
  timeBetweenGoo: number | null;
  /** Null if no Alien dives. */
  timeBetweenDives: number | null;
  diveTime: number;
  aliensPerStar: number;
  bigAlienSize: number;
  bigAlienY: number;
  bigAlienHits: number;
};

/** How many parts the Life Bar has. */
export const fullLife = 5;

/** A number from 0 up to 1, such as `Math.random`. */
export type PickRandom = () => number;

/** The width depends on the window, within limits that keep the Sky playable. */
export const skyMeasures = {
  tall: { height: 200, shipY: 170, shipSize: 19, minWidth: 85, maxWidth: 150 },
  wide: { height: 130, shipY: 111, shipSize: 17, minWidth: 170, maxWidth: 310 },
} as const;
