# Task 033 — Brick Breaker: Art and Rules

## Objective
Add Brick Breaker as the eighth game, up to the point of playing it: its scope and rules in the docs, its picture, three levels with their Boards, the rules for the Ball, the Paddle and the Bricks, its Game Details, and its card in the Games Directory. Task 034 makes it playable.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/architecture.md
- [x] Read .factory/docs/frontend.md — the Game contract and "Adding a game"
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md — the save format does not change
- [x] Check mockups/brick-breaker.html (open in a browser)

### Brick Breaker rules
To be added to app.md in this task.

- A **Board** has rows of **Bricks** at the top, a **Paddle** at the bottom and one **Ball**.
- There are three levels with three Boards each, played in order. Nothing about a Board is random.

| Level | Ball | Paddle | Bricks in a row, tall / wide window |
|---|---|---|---|
| Easy | Slow | Wide | 5 / 9 |
| Medium | Quick | Medium | 7 / 13 |
| Hard | Fast | Narrow | 9 / 17 |

- To fill the screen, a Board has other Bricks on a tall window than on a wide one. The window counts when the Board is opened; after that, the Board keeps its Bricks.
- The child slides the Paddle left and right. The Ball waits on the Paddle until the child taps, and is then **launched**.
- The Ball bounces off the sides, the top, the Paddle and the Bricks. Its speed never changes during a level.
- Where the Ball lands on the Paddle decides where it goes: the further from the middle, the wider the bounce. It never goes straight up.
- A colored Brick **breaks** when the Ball touches it. Color makes no difference. **Gray Bricks** never break, and are only on Hard Boards.
- A Ball that falls past the Paddle is a **Drop**. It comes back to the Paddle, and the broken Bricks stay broken. There are no lives, and a child cannot lose.
- With fewer than 7 colored Bricks left, the Paddle often aims the Ball at one of them, so the end does not take long. A Ball caught between Gray Bricks turns a little until it gets out.
- The Board is **cleared** when all colored Bricks are broken. The child is told how many Drops there were.
- The level is **finished** when all 3 Boards are cleared. There is nothing to measure.
- **Start over** and **Do it again** put back all Bricks of the same Board. **Play again** starts the level at its first Board.

## Scope

| Action | File |
|--------|------|
| Create | src/games/brick-breaker/ — brickBreakerGame, brickBreakerText, brickBreakerLevels, brickBreakerColors |
| Create | src/games/brick-breaker/boards/ — easyBoards, mediumBoards, hardBoards, each for tall and wide windows |
| Create | src/games/brick-breaker/logic/ — board.types, buildBoard, findBrickPlace, resizeBoard, slidePaddle, launchBall, moveBall, bounceOffPaddle, hitBrick, countBricksLeft, isBoardCleared |
| Create | src/games/brick-breaker/components/ — BrickBreakerPicture, BrickBreakerHowToPlay, BrickBreakerPlay (temporary) |
| Modify | src/games/gamesDirectory.ts |
| Update | .factory/docs/app.md, architecture.md, ux.md, frontend.md, README.md |

## Acceptance Criteria

### Functional (happy path)
- [x] The Games Directory shows Brick Breaker as the eighth card: 2 columns on phones, 3 from 700 wide
- [x] All cards are readable and nothing is cut off at 320, 390, 700 and 1280 wide
- [x] Game Details matches the mockup at 390 and 1280 wide: picture, text, three level buttons in one row ("Easy" over "slow ball"), and brown level colors
- [x] The game id is `brick-breaker`; level ids are `easy`, `medium` and `hard`
- [x] The game picture matches the mockup art
- [x] The shell contains no Brick Breaker names or rules

### Rules
- [x] All 18 Boards have the same Bricks as the mockup
- [x] With the same start and the same random numbers, the Ball moves as in the mockup's own code
- [x] A simulated player clears all 18 Boards many times over, and the Ball never gets stuck, leaves the Board or jumps through a Brick
- [x] A Drop keeps the broken Bricks

### Empty state
- [x] With nothing finished, the level buttons show no stars

### Error state
- [x] An unknown Brick Breaker level in the web address goes to the Games Directory

### Loading state
- [x] Not applicable: the art ships inside the app

### Animation
- [x] Only the existing screen fade; instant with reduced motion

### Docs
- [x] app.md: vision, target user, journey, domain model, core features, out of scope, the "turn-based" constraint and design sources include Brick Breaker
- [x] ux.md: Brick Breaker screens, colors, motion, accessibility and references
- [x] frontend.md: folder tree and state. README.md: summary and features

### Technical
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 032 — Word Mix and Make the Number: Bigger Tiles (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Compare the directory and Brick Breaker's Game Details with the mockup

## Notes

**From the mockup**
- Card: "Bounce the ball, break the bricks." Details: "Slide the paddle to bounce the ball. Break every colored brick to win!" Level details: "slow ball", "quick ball", "fast ball".
- Picture label: "A smiling ball bouncing off a paddle into rows of colorful bricks with faces". Picture background #7D5A48.
- Level buttons: selected #38261F with white text; unselected #F5EBE4 with #38261F text.
- Bricks, face / edge: red #F0433A / #B92A22, yellow #FFD23F / #D9A514, blue #1B9AD6 / #11719F, green #3DBE6B / #27894A, pink #FF9CC6 / #D96A9C. Gray #A9A4B5 / #7D778C.
- Measures, tall / wide: Board height 200 / 130, top of the Paddle at 181 / 117. Paddle width 32, 27, 22 / 48, 40, 33. Ball speed per second 78, 98, 116 / 72, 92, 110. Ball radius 3. Bricks are 8 high with gaps of 1.4, 3 from the sides and 4 from the top. The Board is as wide as the screen allows, and the Bricks stretch with it.
- Bounce off the Paddle: from 0.14 to 1 radian. Launch: 0.35 radian toward the middle.

**Differences from the mockup, confirmed by the developer on 2026-12-25**
- A finished level shows a star, without a number. The mockup saves nothing.
- The Board has limits to how far it stretches, so that a turned phone or an odd window stays playable. The mockup stretches without limit.

**Implementation**
- The rules are pure functions that take the time passed and a random number source, so Task 034 only has to draw what they return.
- Check the rules with a temporary script. Do not add automated tests.
- No new packages are needed for this task.

**Completed 2026-12-25.**

- A temporary script ran the mockup's own code next to these rules on all 18 Boards: from the same position and with the same random numbers, every one of about 390,000 steps gave the same Ball, Bricks and Drops.
- A simulated player then cleared every Board 40 times, at widths over the whole range. It never got stuck. Clearing takes about 1 minute for the smallest Easy Board and 3 to 4 minutes, at most 6, for a Hard one.
- `findBricksLeft` replaced the planned `countBricksLeft`, because the Paddle also needs to know which Bricks they are. `aimBall`, `findWaitingBall` and `BallFace` were added.
- On tall windows the Board is 85 to 150 wide for its height of 200, and on wide ones 170 to 310 for its height of 130.
- At 320×568 Game Details scrolls to reach Start, as in the other games.

Checked in Chrome only, on the exported web build, not on Android or iPhone.
