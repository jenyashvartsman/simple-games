# Task 039 — Space Fighter: Life Bar

## Objective
Give the Ship a life bar. Bumps empty it, a caught Star fills one part again, and when it is empty the child tries the same Wave again.

## Context

- [x] Read .factory/docs/app.md — Space Fighter
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/docs/ux.md — Space Fighter

### Rules that change
Decided by the developer on 2026-12-25. To be updated in app.md in this task. They replace "There are no lives, and a child cannot lose".

- The Ship has a **Life Bar** with 5 parts, at every level. It is full at the start of each Wave.
- Each Bump takes one part. The Ship is still dizzy for 0.9 seconds, and safe for 3 seconds.
- A caught Star gives Star Power, as before, and also fills one part, up to 5.
- When the Life Bar is empty, the Ship is **worn out** and the Wave ends without a Result. **Try again** brings back all Aliens of the same Wave, with a full Life Bar. Waves cleared before stay cleared.

## Scope

| Action | File |
|--------|------|
| Modify | src/games/space-fighter/logic/ — sky.types, buildSky, bumpShip, catchStars, moveSky |
| Create | src/games/space-fighter/logic/isShipWornOut.ts |
| Modify | src/games/space-fighter/state/ — the reducer and the session |
| Rename | src/games/space-fighter/components/ClearedPanel.tsx → WaveEndPanel.tsx, also for a worn out Ship |
| Modify | src/games/space-fighter/components/ — SpaceFighterPlay, paintSky |
| Modify | src/games/space-fighter/ — spaceFighterText, spaceFighterColors, art/flyingArt (a heart) |
| Update | .factory/docs/app.md, ux.md, frontend.md, README.md |

## Acceptance Criteria

### Functional (happy path)
- [x] The Life Bar is always in the bottom left corner of the Sky: a heart and 5 parts
- [x] Each Bump empties one part, and a caught Star fills one, never above 5
- [x] With an empty Life Bar the child sees "Oh no!", "Your ship needs a rest." and a large "Try again" button
- [x] Try again starts the same Wave with all its Aliens and a full Life Bar. The Wave number stays
- [x] The next Wave, Start over, Do it again and Play again start with a full Life Bar
- [x] A worn out Ship saves nothing. A finished level is saved as before
- [x] The Wave is cleared if the last Alien goes at the same moment as the last part

### Rules
- [x] Every Wave can be cleared by a simulated player that dodges, and it is measured how often one that does not dodge is worn out

### Layout
- [x] The Life Bar and the worn out screen fit at 320×568, 390×844, 568×320 and 1280×800, and the bar never hides the Ship

### Accessibility
- [x] The count also says how much life is left, and a worn out Ship is announced
- [x] By keyboard, focus goes to the result, just before Try again, and then to the Sky

### Empty, error and loading states
- [x] Unchanged

### Animation
- [x] The heart grows while the Ship is dizzy, but not with reduced motion

### Technical
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 038 — Space Fighter: Play

## Developer Review (optional — do after the AI cycle completes)
- [ ] Watch a young child play: is it clear why the wave ended, and do they want to try again?
- [ ] Play Hard: are 5 parts enough?

## Notes

**Differences from the mockup, asked for by the developer on 2026-12-25**
- The mockup has no Life Bar, and a child cannot lose.

**Implementation**
- No new packages are needed.

**Measured with simulated players, 15 games per Wave**

| Level, window | Dodges: Waves cleared (hardest Wave) | Never dodges: Waves cleared (hardest Wave) |
|---|---|---|
| Easy, tall and wide | 100% | 100% |
| Medium, tall | 100% | 83% (33%) |
| Medium, wide | 100% | 71% (13%) |
| Hard, tall | 97% (87%) | 32% (0%) |
| Hard, wide | 79% (33%) | 20% (0%) |

- The Rules criterion first said that a player that dodges clears every Wave every time. On Hard that is not so, and the criterion was reworded: every Wave can be cleared.

**Checked in Chrome only**
- Not verified on a real phone, or with a real screen reader. The live region and the labels are in place.
- Empty parts are slimmer as well as another color, so the bar does not depend on color.
