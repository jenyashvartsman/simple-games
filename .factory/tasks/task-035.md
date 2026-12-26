# Task 035 — Brick Breaker: Random Shapes

## Objective
Make the Boards of Brick Breaker more fun: replace the nine plain Boards, which are mostly full rows, with 24 pictures made of Bricks, and pick 3 of them at random each time a level starts.

## Context

- [ ] Read .factory/docs/app.md — Brick Breaker
- [ ] Read .factory/docs/frontend.md
- [ ] Read .factory/docs/ux.md — Brick Breaker

### Rules that change
To be updated in app.md in this task.

- The Bricks of a Board make a **Shape**, such as a heart or a robot. Each level has 8 Shapes of its own:

| Level | Shapes | Columns, tall / wide window | Colored Bricks, about |
|---|---|---|---|
| Easy | Heart, house, tree, fish, boat, mushroom, smile, flower | 7 / 11 | 20 to 40 |
| Medium | Butterfly, rocket, cat, crown, car, umbrella, duck, ghost | 9 / 15 | 35 to 60 |
| Hard | Robot, castle, owl, dinosaur, rainbow, spaceship, crab, whale | 11 / 19 | 50 to 85 |

- Each Shape is drawn twice, for tall and for wide windows, so that it fills the space for Bricks on both.
- A Play Session is 3 different Shapes, picked at random from the level's 8. Opening a level and **Play again** pick new ones.
- **Start over** and **Do it again** put back the same Shape.
- Gray Bricks are still only on Hard, where every Shape has some. They never close off a colored Brick.
- Ball, Paddle and bouncing stay as they are.

## Scope

| Action | File |
|--------|------|
| Create | src/games/brick-breaker/shapes/ — brickShape.types, easyShapes, mediumShapes, hardShapes |
| Delete | src/games/brick-breaker/boards/ — the plain Boards |
| Create | src/games/brick-breaker/logic/pickShapes.ts |
| Modify | src/games/brick-breaker/brickBreakerLevels.ts, logic/board.types.ts, state/, components/BrickBreakerPlay.tsx |
| Update | .factory/docs/app.md, ux.md, frontend.md, README.md |

## Acceptance Criteria

### Functional (happy path)
- [ ] Every level has 8 different Shapes, each for tall and wide windows, and a child can tell what they are
- [ ] Opening a level and Play again pick 3 different Shapes in a random order. Over many starts, every Shape comes up
- [ ] Start over and Do it again keep the Shape, also after the window has turned
- [ ] A turned window keeps the Bricks during play, as before
- [ ] The message about Gray Bricks shows on every Hard Board, and only there
- [ ] Finishing three Boards still saves the level once, and earlier saved levels stay finished

### Rules
- [ ] A simulated player clears all 48 drawings many times over without getting stuck
- [ ] No Shape reaches lower than the plain Boards did, so the message and the Paddle stay free

### Layout
- [ ] All Shapes look right at 390 and 1280 wide, and fit at 320×568 and 568×320

### Empty, error and loading states
- [ ] Unchanged

### Animation
- [ ] Unchanged

### Technical
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
- Task 034 — Brick Breaker: Play (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Look at the Shapes: can a child name them?
- [ ] Play each level twice: is it more fun, and is Hard short enough now?

## Notes

**Differences from the mockup, asked for by the developer on 2026-12-25**
- The mockup has three fixed Boards per level, mostly full rows. The developer found them boring.

**Implementation**
- As in Finish the Picture and Connect the Dots, the Play Session holds the picked Shapes.
- Check the rules with a temporary script. Do not add automated tests.
- No new packages are needed.
