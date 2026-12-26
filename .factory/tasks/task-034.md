# Task 034 — Brick Breaker: Play

## Objective
Make Brick Breaker fully playable at all three levels, with the Board drawn on a canvas: sliding the Paddle, launching the Ball, breaking Bricks, Drops, Start over, the cleared Board, saving the finished level, and going to the next Board and level. The canvas is shared, so later games with constant motion can use it too.

## Context

- [x] Read .factory/docs/app.md — Brick Breaker rules, added in Task 033
- [x] Read .factory/docs/architecture.md — stack, offline and privacy
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md
- [x] Check mockups/brick-breaker.html (open in a browser)

### Drawing on a canvas
Decided by the developer on 2026-12-25: games of this type, where things move all the time, are drawn on a canvas.

- On the web it is the browser's own `<canvas>`. On Android and iPhone it is `@shopify/react-native-skia`, because React Native has no canvas.
- A game paints with a small shared **Brush**: rounded rectangles, circles and lines. The painting code is written once and is the same on every platform.
- The other games keep `react-native-svg`. Text and buttons stay normal components, so that screen readers and the keyboard can use them.

## Scope

| Action | File |
|--------|------|
| Install | @shopify/react-native-skia, with `npx expo install` |
| Create | src/shared/canvas/ — brush.types.ts, GameCanvas.tsx (Android and iPhone), GameCanvas.web.tsx, useFrames.ts |
| Create | src/games/brick-breaker/state/ — brickBreakerReducer, useBrickBreakerSession |
| Create | src/games/brick-breaker/components/ — Board, paintBoard, ClearedPanel, useSteering, usePaddleKeys, useBrickBreakerLayout |
| Modify | src/games/brick-breaker/components/BrickBreakerPlay.tsx — replaces the temporary screen |
| Modify | src/shared/theme/theme.ts, .factory/ux/theme.ts and src/shared/motion/useGameMotion.ts — how long a Brick takes to break |
| Update | .factory/docs/architecture.md, frontend.md and ux.md — the canvas, and when a game uses it |
| Update | README.md |

## Acceptance Criteria

### Functional (happy path)
- [x] The Paddle follows a finger anywhere on the Board, and on the web also the mouse without a button pressed. It never leaves the Board
- [x] The Ball waits on the Paddle and moves with it. Letting go launches it
- [x] Bricks break, Gray Bricks light up when hit, and the count goes down: "25 bricks to go", "1 brick to go", "All done!"
- [x] After a Drop the Ball is back on the Paddle, with "Oops! Tap to try again." The broken Bricks stay broken
- [x] At the start: "Slide the paddle, then tap to start.", or "Gray ones never break! Tap to start." on Boards with Gray Bricks
- [x] Start over puts back all Bricks of the Board
- [x] A cleared Board shows a large Ball, "You did it!" and "You never dropped the ball!", "You dropped the ball once." or "You dropped the ball 3 times."
- [x] The buttons are then "Next bricks" and "Do it again". After the third Board they are "Next: Medium", or "All games" after Hard, and "Play again"
- [x] The top bar shows Stop, "Easy 1/3" with the Bricks left below it, and Start over
- [x] The level is saved once, after its third Board. Its button then shows a star, also after closing and reopening the app
- [x] "Next: Medium" opens the next level and saves it as the last level
- [x] A finger still on the Board when it is cleared presses no button by accident
- [ ] Stop and the device Back button return to Game Details, and nothing keeps running
- [x] A second finger does not disturb the first. Playing never scrolls the page
- [ ] When the app is in the background or the tab is hidden, the Ball stands still, and does not jump when the child returns
- [x] When the window turns, the Board keeps its Bricks and the Ball stays on it
- [x] Everything fits without scrolling, while playing and when cleared: at 320×568, 390×844, 568×320, 700×800 and 1280×800
- [x] All nine Boards, the Ball in the air and the cleared Board match the mockup at 390 and 1280 wide

### Canvas
- [ ] The Board is drawn on a canvas on every platform, and is sharp on screens with a high pixel density
- [x] The Ball moves smoothly: at Hard, with all Bricks, drawing a frame takes well under 16 ms, and React does not render on every frame
- [x] The web version does not contain Skia, and its size grows by the game's own code only

### Accessibility
- [x] By keyboard: Left and Right slide the Paddle for as long as they are held, and Space or Up launches the Ball. Focus is visible, and goes to the cleared Board, just before the Next button
- [ ] The count, the messages and the result are available to screen readers. The number of Bricks is not read out for each one

### Empty state
- [x] At the start the Ball is on the Paddle in the middle, with every Brick in place

### Error state
- [x] An unknown level goes to the Games Directory; if saving fails, the child still sees the result

### Loading state
- [x] Not applicable: the Board appears at once

### Animation
- [x] A broken Brick grows and fades in 180 ms, and the cleared Board appears in 350 ms. With reduced motion both are instant. The Ball still moves, because it is the game

### Technical
- [x] No network requests, permissions or tracking are added by the new package
- [x] Works offline in the web build (`npm run build:web`)
- [x] Type check passes
- [x] Build succeeds, for Android and iPhone too
- [x] Lint passes

## Dependencies
- Task 033 — Brick Breaker: Art and Rules

## Developer Review (optional — do after the AI cycle completes)
- [ ] Play it on a real Android phone and iPhone: is the Board drawn correctly, and does the Ball move smoothly? The canvas there is a different one from the web, and could not be tried here
- [ ] Watch a young child play Easy: is the Ball slow enough, and does the finger hide the Paddle?
- [ ] Play Hard to the end: is it fun, or too long?

## Notes

**From the mockup**
- Background #7D5A48, Board and Start over #38261F. Paddle #FFFDF8 / #DDCFC5, 2.5% of the height, or 3.6% on wide windows. Ball #FFD23F with a smile.
- Board corners 26. Bricks have corner radius 9 and an edge of 4. Gray Bricks sleep; when hit they are #D6D2DF and shrink to 93% for 150 ms.
- A broken Brick grows to 135% and fades in 180 ms.
- Message at 71% of the height, or 73% on wide windows, 19 / 24 high. It is on the Board only while the Ball waits.
- Cleared: Ball 170, or 190 on wide windows and at most 26% of the height; title 44 / 60; text 19 / 22; large button 72 high and at most 340 wide.

**Differences from the mockup, confirmed by the developer on 2026-12-25**
- After the third Board the smaller button is "Play again", and after Hard the large one is "All games", as in the other games. The mockup has "Do it again" there, and "Play again" after Hard.
- An arrow key moves the Paddle smoothly while it is held. In the mockup it jumps by 9.
- Start over goes once the Board is cleared, as in Hanoi Tower. The mockup keeps it.
- Spaces and round buttons follow the shared Game Layout, with the top bar above everything on every window.
- **Playing needs sight.** Like drawing in Finish the Picture, it is an exception to the accessibility rules, and ux.md says so.

**Implementation**
- The Ball, Paddle and Bricks are in a ref and change on every frame. The reducer holds only what the screen shows: which Board, waiting, flying or cleared, Bricks left and Drops.
- Use React Native's own touch handling. No gesture library.

**Completed 2026-12-25.**

Decisions:
- The Bricks and the moving Paddle and Ball are on two canvases, so that up to 119 Bricks are not painted on every frame.
- A cleared Board fills the whole play area, also when the window was turned, so that the result always has room.
- Start over and Do it again use the shape of the window as it is then. After turning a phone, they fill the screen again.
- `findBoardWidth` was added, and `gameCanvas.types.ts`, which both canvases share.
- The web version grew by about 21 KB and contains no Skia. The package asks for no Android permissions.
- With the processor slowed down 4 times, a frame at Hard took 0.8 ms on average and 4.8 ms at most.

Not ticked, because only part could be checked here:
- Back: Stop, and that nothing runs afterwards, were tried. Android's Back button was not.
- Background: a pause of 1.5 seconds in the browser made no jump. A phone in the background was not tried.
- Canvas: in the browser it is right and sharp. For Android and iPhone only the type check and the bundles were checked, so **nobody has seen the Skia canvas yet**.
- Screen reader: labels and the live area were checked in the page. No real screen reader was used.

Checked with temporary scripts in Chrome only, on the exported web build: all 18 Boards by eye, Easy and Hard played to the end and the first two Boards of Medium by a simulated player, seven window sizes from 320×568 to 1920×1080, turning, simulated touch with a second finger and an interrupted touch, keyboard, reduced motion, saving, a failing save, and offline play.
