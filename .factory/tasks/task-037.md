# Task 037 — Space Fighter: Art and Rules

## Objective
Add Space Fighter as the ninth game, up to the point of playing it: its scope and rules in the docs, its picture, three levels with their Waves, the rules for the Ship, the Zaps, the Aliens and the Goo, its Game Details, and its card in the Games Directory. Task 038 makes it playable.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/architecture.md
- [x] Read .factory/docs/frontend.md — the Game contract and "Adding a game"
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md — the save format does not change
- [x] Check mockups/space-fighter.html (open in a browser)

### Space Fighter rules
To be added to app.md in this task.

- The **Sky** has a **Wave** of **Aliens** at the top and the child's **Ship** near the bottom.
- There are three levels. Each has nine Waves of its own: six plain ones, and three with a **Big Alien**.
- A Play Session is 3 different Waves, picked at random from the level's own: two plain ones, and then one with a Big Alien.

| Level | Goo | Dives | Aliens in a row, tall / wide window |
|---|---|---|---|
| Easy | Only from the Big Alien | None | 4 / 8 |
| Medium | Some | Some | 6 / 12 |
| Hard | Lots | Many | 8 / 16 |

- To fill the screen, a Wave has other Aliens on a tall window than on a wide one. The window counts when the Wave is opened; after that, the Wave keeps its Aliens.
- The child slides the Ship left and right. It waits until the child **starts** the Wave, and then **zaps** by itself, straight up, for as long as the Wave lasts.
  - With a finger, the child drags the Ship: it moves as far as the finger, from where it is. Letting go after a drag starts a waiting Wave. A tap does nothing.
  - The Ship follows the mouse, and a click starts the Wave. On a keyboard, the arrow keys and Space do the same.
- An Alien hit by a **Zap** is gone. Its color makes no difference. An Alien with a **Helmet** takes two hits: the first one breaks the Helmet. Helmets are only on Hard.
- A Big Alien takes 14, 28 or 40 hits. A bar above it shows how many are left.
- The Aliens sway from side to side. In a **Dive**, one Alien swoops toward where the Ship was, leaves at the bottom and comes back to its place from the top.
- **Goo** falls straight down from an Alien, or from the Big Alien.
- Goo or a diving Alien that touches the Ship is a **Bump**. The Ship is dizzy and does not zap for 0.9 seconds, and nothing can bump it again for 3 seconds. There are no lives, and a child cannot lose.
- Now and then a zapped Alien drops a **Star**. A Ship that catches it has **Star Power** for 6 seconds: it zaps in three directions.
- The Wave is **cleared** when all Aliens are gone. The child is told how many Bumps there were.
- The level is **finished** when all 3 Waves are cleared. There is nothing to measure.
- **Start over** and **Do it again** bring back all Aliens of the same Wave. Opening a level and **Play again** both pick new Waves.

## Scope

| Action | File |
|--------|------|
| Create | src/games/space-fighter/ — spaceFighterGame, spaceFighterText, spaceFighterLevels, spaceFighterColors |
| Create | src/games/space-fighter/waves/ — easyWaves, mediumWaves, hardWaves, each for tall and wide windows |
| Create | src/games/space-fighter/art/ — the Ship, the five Aliens, the Big Alien, Star, Goo, burst and planet, as shapes that both an Svg and the canvas can draw |
| Create | src/games/space-fighter/logic/ — sky.types, buildSky, findSkyWidth, resizeSky, steerShip, startWave, findAlienPlace, moveSky and its steps (zaps, Goo, Dives, Stars, Bumps), findAliensLeft, isWaveCleared, pickWaves |
| Create | src/games/space-fighter/components/ — SpaceFighterPicture, SpaceFighterHowToPlay, SpaceFighterPlay (temporary) |
| Modify | src/games/gamesDirectory.ts |
| Update | .factory/docs/app.md, architecture.md, ux.md, frontend.md, README.md |

## Acceptance Criteria

### Functional (happy path)
- [x] The Games Directory shows Space Fighter as the ninth card: 2 columns on phones, 3 from 700 wide
- [x] All cards are readable and nothing is cut off at 320, 390, 700 and 1280 wide
- [x] Game Details matches the mockup at 390 and 1280 wide: picture, text, three level buttons in one row ("Easy" over "calm aliens"), and blue level colors
- [x] The game id is `space-fighter`; level ids are `easy`, `medium` and `hard`
- [x] The game picture matches the mockup art
- [x] The shell contains no Space Fighter names or rules

### Rules
- [x] The 9 Waves of the mockup are among the 27, with the same Aliens on tall and wide windows
- [x] All rows of a plan are equally long, no two Waves of a level are alike, and no Alien stands behind a Big Alien
- [x] A Play Session has 2 different plain Waves and then one with a Big Alien, and all of them turn up
- [x] With the same start, steering and random numbers, everything moves as in the mockup's own code
- [x] A simulated player clears all 27 Waves many times over, at the smallest and largest widths, and no Wave gets stuck
- [x] A Bump never ends the Wave or brings back an Alien

### Empty state
- [x] With nothing finished, the level buttons show no stars

### Error state
- [x] An unknown Space Fighter level in the web address goes to the Games Directory

### Loading state
- [x] Not applicable: the art ships inside the app

### Animation
- [x] Only the existing screen fade; instant with reduced motion

### Docs
- [x] app.md: vision, target user, journey, domain model, core features, out of scope, the "turn-based" constraint and design sources include Space Fighter
- [x] ux.md: Space Fighter screens, colors, motion, accessibility and references
- [x] frontend.md: folder tree and state. README.md: summary and features

### Technical
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 036 — Brick Breaker: Drag Only on Touch Screens (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Compare the directory and Space Fighter's Game Details with the mockup

## Notes

**From the mockup**
- Card: "Zap the aliens, dodge the goo." Details: "Slide your ship to dodge the goo. Zap every alien to win!" Level details: "calm aliens", "some goo", "lots of goo".
- Picture label: "A rocket ship with a smiling pilot zapping a row of silly aliens, with a ringed planet behind". Picture background #0B1240. The picture stands on the bottom edge.
- Level buttons: selected #2B3FA6 with white text; unselected #E3E8FC with #2B3FA6 text.
- Measures, tall / wide: Sky height 200 / 130, Ship at 170 / 111, Ship size 19 / 17. A Zap travels 80% of the height per second, a Star 17%. The Sky is as wide as the screen allows.
- The Ship follows at up to 420 per second.

| Tall / wide | Easy | Medium | Hard |
|---|---|---|---|
| Alien size | 15 / 16 | 12.5 / 12.5 | 10 / 10.6 |
| Row distance | 19 / 18 | 14.5 / 13.6 | 11.6 / 11.6 |
| First row at | 16 / 14 | 12 / 10 | 10 / 9 |
| Seconds between Zaps | 0.55 | 0.44 | 0.38 |
| Goo speed per second | 44 / 30 | 58 / 40 | 72 / 50 |
| Seconds between Goo, about | 2.4, Big Alien only | 2.2 | 1.3 / 1 |
| Seconds between Dives, about | — | 3.6 | 2.1 / 1.7 |
| Seconds a Dive takes | — | 4.2 | 3.7 |
| Aliens zapped for each Star | 7 / 10 | 14 | 20 |
| Big Alien: size | 42 / 38 | 44 / 40 | 46 / 42 |
| Big Alien: hits | 14 | 28 | 40 |

**Differences from the mockup, confirmed by the developer on 2026-12-25**
- The Waves are random. The mockup has three fixed Waves per level.
- A finished level shows a star, without a number. The mockup saves nothing.
- The Sky has the same limits to how far it stretches as the Board in Brick Breaker: 85 to 150 wide on tall windows, 170 to 310 on wide ones. The mockup stretches without limit.
- A finger drags the Ship, and a tap does not start the Wave, as in Brick Breaker since Task 036. In the mockup the Ship jumps to the finger, and a tap starts.

**Implementation**
- The rules are pure functions that take the time passed and a random number source, so Task 038 only has to draw what they return.
- Check the rules with a temporary script. Do not add automated tests.
- No new packages are needed.

**Completed 2026-12-25.**

- A temporary script ran the mockup's own code next to these rules on all 18 plans of its Waves, with the same steering and random numbers. All 115,000 steps gave the same Ship, Aliens, Zaps, Goo, Stars and Bumps.
- A simulated player then cleared each of the 27 Waves 36 times, at the smallest, usual and largest widths of tall and wide windows. None got stuck. A Wave takes about 12 seconds at Easy on a phone, and 35 at Hard; on wide windows 18 and 56, at most 76. A child who aims less well needs longer.
- The Waves of a level each have their own plans for tall and wide windows. At the smallest widths too, no Alien is behind the Big Alien.
- The step that moves everything is split into one file per thing that happens: see `moveSky.ts`.

Checked in Chrome only, on the exported web build, not on Android or iPhone.
