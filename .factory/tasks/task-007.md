# Task 007 — Garden Maze: Play

## Objective
Make Garden Maze fully playable: the dark maze, moving the mouse, Start over, the win screen, saving the finished level, and going to the next level.

## Context

- [x] Read .factory/docs/app.md — Garden Maze rules, added in Task 006
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md
- [x] Check mockups/garden-maze.html (open in a browser)

## Scope

| Action | File |
|--------|------|
| Create | src/games/garden-maze/state/ — gardenMazeReducer, useGardenMazeSession |
| Create | src/games/garden-maze/components/ — Maze, Path, Walls, StepButton, PlayingPanel, FoundPanel, useGardenMazeLayout |
| Modify | src/games/garden-maze/components/GardenMazePlay.tsx — replaces the temporary screen |
| Modify | src/shared/components/GameTopBar.tsx — a plain title, without the purple background |
| Modify | src/shared/theme/theme.ts and src/shared/motion/useGameMotion.ts — only if the mouse needs its own duration |
| Update | .factory/docs/ux.md and frontend.md — if details change while building |
| Update | README.md — features |

## Acceptance Criteria

### Functional (happy path)
- [x] Arrows show the ways out that have not been visited. Tapping one moves the mouse one Step
- [x] The mouse can go back through visited Squares, which have no arrow. The cheese has no arrow, but can be tapped when the mouse is next to it
- [x] A tap anywhere on the maze steps toward that side, so small Squares are easy to hit. A tap toward a Wall, or on the mouse, does nothing
- [x] Only visited Squares, their Walls and their ways out are visible; untried ways fade into the dark. The rest of the maze is not revealed, on screen or to a screen reader
- [x] Visited Squares are marked with a dot
- [x] Start over keeps the same Maze, puts the mouse back at the start and makes the maze dark again
- [x] Reaching the cheese lights up the whole Maze and shows "You found it!"
- [x] The finished level is saved once, and its button in Game Details then shows a star, also after closing and reopening the app
- [x] "Next: Medium" opens the next level and saves it as the last level; after Hard the button is "All games"
- [x] "Play again" makes a new Maze at the same level
- [ ] Stop and the device Back button return to Game Details, even after several levels
- [x] The maze fits on screen at every level: at 320 wide, in phone landscape, and at 1280 wide
- [x] Matches the mockup at 390 and 1280 wide, apart from the differences listed in Notes
- [x] On the web, the game can be played by keyboard with a visible focus ring, and focus is not lost after a Step
- [ ] With a screen reader, each way out has a label such as "Step right", and the win message is announced

### Empty state
- [x] Not applicable: a maze always has Squares

### Error state
- [x] An unknown level goes to the Games Directory; if saving fails, the child still sees the win screen

### Loading state
- [x] The maze appears at once, also at 10×10

### Animation
- [x] The mouse moves in 180 ms; instant with reduced motion. Quick taps are handled correctly and never go through a Wall. No confetti, no sound

### Technical
- [x] Works offline in the web build (`npm run build:web`)
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 006 — Garden Maze: Art and Rules

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Play Easy to a win, tap Next, then Stop, and check the star
- [ ] Try Hard on a real phone: is the mouse easy to steer?
- [ ] Watch a child who cannot read: do they understand the arrows?

## Notes

**Proposed differences from the mockup, to confirm in review**
- The mockup's win screen has one button, which becomes "Play again" after Hard. Here it works like Block Swap: a large Next or "All games" button, plus a smaller "Play again" button. This follows the user journey in app.md.

**From the mockup**
- Background #0B2A2E. Hedge frame and Walls #3DB070. Dark ground #0D3431 with #2B6A5C dots. Path #F8E2AE. Visited dots #C2410C. Start over button #1B5650.
- Hedge frame: padding 16 and corner radius 30 on phones; 26 and 44 on wide windows.
- The top bar shows the level name, with no background behind it.
- Playing: "Find the cheese" and Start over. There is no hint and no step count.

**Implementation**
- Keep the starting Maze and the visited Squares in the reducer. Work out what is visible and whether the cheese is found; never store them.
- Replace the current route when going to the next level, as in Task 004.
- No new packages are needed.

**Completed 2026-12-23.**

Not ticked, because they need a real device:
- Stop, and the browser's Back button, return to Game Details after several levels. The Android Back button was not tried.
- The labels are in place, and the win message is in a live region, as in Block Swap. No screen reader was run.

Decisions:
- The reducer keeps the Maze and the Mouse's whole trail. The Mouse is animated along the trail, so quick taps never show it cutting through a Wall. Start over puts it back at once.
- Not in the scope table: `logic/findPlace`, `findTapDirection` and `findVisibleMaze`, `components/WalkingMouse`, and `isRingVisible` in `useFocusRing.ts`. The theme copy in `.factory/ux/` has the new `mouseStep` duration too.
- `GameTopBar` has an optional `isPlain`, so Block Swap keeps its purple background.
- After a keyboard Step, focus goes straight on, then to a new way, then back.
- The win screen has Next or "All games", plus "Play again", as proposed above.

Other differences from the mockup:
- At 1280×800 the Maze is 608 wide, not 532. It follows the board size in ux.md, like Block Swap.
- The large button is 76 tall on phones, not 72, because it is shared.
- On short windows the hedge frame uses the phone sizes, to leave more room for the Maze.

On a phone in landscape narrower than 700, the Maze fits, but the text and buttons are below it. The win screen scrolls to them, as in Block Swap.

Checked in Chrome only, at 320, 390, 667, 700, 844 and 1280 wide, with the offline web build. At 10×10, a Square is about 26 px wide at 320 and in phone landscape.

**Changed on 2026-12-23, after the developer played it:** it was too easy. The Cheese is now hidden until the Mouse reaches it, and the start and the Cheese are in random Squares in each new Maze. This replaces the fixed corners in Task 006 and the criterion above that the cheese has no arrow.

**Added on 2026-12-23, at the developer's request:** on the web, the arrow keys move the Mouse.
