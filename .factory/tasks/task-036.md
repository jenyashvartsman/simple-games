# Task 036 — Brick Breaker: Drag Only on Touch Screens

## Objective
On touch screens, move the Paddle only by dragging. A tap must not make the Paddle jump, and must not launch the Ball.

## Context

- [ ] Read .factory/docs/app.md — Brick Breaker
- [ ] Read .factory/docs/frontend.md
- [ ] Read .factory/docs/ux.md — Brick Breaker

### Rules that change
To be updated in app.md in this task.

- With a finger, the child **drags** the Paddle: it moves as far as the finger moves, from where it is. The finger can be anywhere on the Board, so it does not have to hide the Paddle.
- The waiting Ball is launched when the child lets go after a drag.
- A tap does nothing.
- With a mouse and a keyboard nothing changes: the Paddle follows the mouse, and a click launches the Ball.

## Scope

| Action | File |
|--------|------|
| Modify | src/games/brick-breaker/components/useSteering.ts, Board.tsx, BrickBreakerPlay.tsx |
| Modify | src/games/brick-breaker/brickBreakerText.ts |
| Create | src/shared/components/isTouchScreen.ts — which text to show |
| Update | .factory/docs/app.md, ux.md, frontend.md, README.md |

## Acceptance Criteria

### Functional (happy path)
- [ ] Putting a finger down anywhere does not move the Paddle
- [ ] Dragging moves the Paddle exactly as far as the finger, while the Ball waits and while it flies
- [ ] A finger that goes past the side of the Board moves the Paddle at once when it turns back
- [ ] Letting go after a drag launches a waiting Ball. A tap launches nothing
- [ ] A finger that is down when the Ball drops can go on dragging, and launches the Ball when it lets go
- [ ] A second finger does not disturb the first, and an interrupted touch launches nothing
- [ ] On touch screens the messages are "Drag the paddle, then let go to start.", "Gray ones never break! Drag, then let go." and "Oops! Drag, then let go to try again."
- [ ] With a mouse and a keyboard, playing and messages are as before. On a laptop with a touch screen, both ways work

### Layout
- [ ] The messages fit at 320×568 and 568×320

### Empty, error and loading states
- [ ] Unchanged

### Animation
- [ ] Unchanged

### Technical
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
- Task 035 — Brick Breaker: Random Shapes

## Developer Review (optional — do after the AI cycle completes)
- [ ] On a real phone: does dragging feel right, and is it clear how to start the Ball?

## Notes

**Differences from the mockup, asked for by the developer on 2026-12-25**
- In the mockup the Paddle jumps to the finger, and a tap launches the Ball.

**Implementation**
- A finger that moves less than 6 px taps.
- Phones, tablets and touch screens in the browser work the same. What counts is the finger or the mouse, not the size of the window.
- No new packages are needed.
