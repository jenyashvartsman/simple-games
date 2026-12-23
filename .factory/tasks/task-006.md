# Task 006 — Garden Maze: Art and Rules

## Objective
Add Garden Maze as the second game, up to the point of playing it: its scope and rules in the docs, the pictures, the maze rules, its Game Details, and its card in the Games Directory. Task 007 makes it playable.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/frontend.md — the Game contract and "Adding a game"
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md — the save format does not change
- [x] Check mockups/garden-maze.html (open in a browser)

### Garden Maze rules
To be added to app.md in this task.

- A **Maze** is an N×N grid of **Squares**. Levels: Easy 5×5, Medium 7×7, Hard 10×10.
- A **Passage** joins two touching Squares. A **Wall** stands between touching Squares with no Passage.
- There is exactly one route between any two Squares, with no loops, so the cheese can always be reached.
- The **Mouse** starts in the top-left Square. The **Cheese** is in the bottom-right Square and is always visible.
- A **Step** moves the Mouse through one Passage. It may go back the way it came. Walls block it; there is no penalty.
- It is night: the child sees only the Squares visited so far, the Walls around them, and the ways out of them. Everything else stays dark.
- The Maze is **finished** when the Mouse reaches the Cheese. The whole Maze then lights up.
- Opening a level makes a new random Maze. **Start over** returns the Mouse to the start of the same Maze, and makes it dark again.

## Scope

| Action | File |
|--------|------|
| Create | src/games/garden-maze/ — gardenMazeGame, gardenMazeText, gardenMazeLevels, gardenMazeColors |
| Create | src/games/garden-maze/logic/ — maze.types, growMaze, findWaysOut, takeStep, isCheeseFound |
| Create | src/games/garden-maze/components/ — Mouse, Cheese, GardenMazePicture, GardenMazeHowToPlay, GardenMazePlay (temporary) |
| Modify | src/games/gamesDirectory.ts |
| Modify | src/games/game.types.ts — see Contract changes |
| Modify | src/screens/game-details/ — GameDetailsScreen, LevelPicker, LevelButton |
| Modify | src/shared/text/appText.ts — label for a finished level with no number |
| Modify | src/games/block-swap/blockSwapGame.ts — only if the contract changes need it |
| Update | .factory/docs/app.md, ux.md, frontend.md |
| Update | CLAUDE.md — project summary, mockup list, Garden Maze names |

### Contract changes
Each one is optional for a game, and Block Swap must look the same as before.
- A Level can have a second line of text, such as "5×5" under "Easy".
- A Game can set its own colors for selected and unselected level buttons.
- A Game can show a finished level with a star and no number.

## Acceptance Criteria

### Functional (happy path)
- [x] The Games Directory shows Block Swap, then Garden Maze, in the existing grid: 2 columns on phones, 3 on wide windows
- [x] Both cards are readable and nothing is cut off at 320, 390, 700 and 1280 wide
- [x] Garden Maze's Game Details matches the mockup at 390 and 1280 wide: picture, text, three level buttons in one row, and green level colors
- [x] Level ids are `easy`, `medium` and `hard`; the game id is `garden-maze`
- [x] A finished level shows a star with no number, and its label says it is finished
- [x] Block Swap's Game Details, saved progress and best results are unchanged
- [x] Mouse, Cheese and the game picture match the mockup art
- [x] At every level size, a new Maze reaches every Square, has no loops, and differs from one time to the next
- [x] A Step works only through a Passage; the right edge of one row never leads to the start of the next
- [x] The shell contains no Garden Maze names or rules

### Empty state
- [x] Not applicable: a game always has levels. With nothing finished, the buttons show no stars

### Error state
- [x] An unknown Garden Maze level in the web address goes to the Games Directory

### Loading state
- [x] Not applicable: pictures ship inside the app

### Animation
- [x] Only the existing screen fade; instant with reduced motion

### Docs
- [x] app.md: Garden Maze is in the domain model, core features and design sources, and out of scope reads "Any game other than Block Swap and Garden Maze"
- [x] ux.md: Garden Maze screens, colors and motion are added
- [x] frontend.md: folder tree and Game contract are up to date

### Technical
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 005 — Offline Web and Release (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Compare the directory and Garden Maze's Game Details with the mockup
- [ ] Check that Block Swap looks the same as before

## Notes

**Decided by the developer on 2026-12-23**
- Garden Maze joins the scope, as two tasks.
- Mazes are random. The mockup has one fixed maze per level.
- A finished level shows a star only.
- Phones keep two columns in the Games Directory. The mockup shows one, so the mockup does not win here.

**Proposed, to confirm in review**
- How to play is text only, as in the mockup. The picture above it is the visual example: the mouse, arrows, paths and cheese.

**From the mockup**
- Level buttons: 72 tall. Selected #1C6243 with white text; unselected #E6F3EA with #1C6243 text.
- To read the export: decode the `__bundler/manifest` JSON of garden-maze.html, then the manifest of each nested page. The mouse, cheese and game picture are SVG files.
- The mockup's code has working rules for steps, walls and what is visible.

**Implementation**
- Until Task 007, `GardenMazePlay` is a plain screen with a working Stop button.
- A Result must be a number. Save 1 for a finished level, so the save format and its version stay the same.
- Check `growMaze` with a temporary script, as in Task 003. Do not add automated tests.
- No new packages are needed.

**Completed 2026-12-23.**

Decisions:
- A Square is a number, counted row by row from 0 at the top left. A Passage is a pair of Squares, lower one first.
- Added `logic/findNeighbors.ts`, which is not in the scope table. `growMaze` and `findWaysOut` both need it, and it is the one place that stops a row from leading into the next.
- Contract: `Level.detail`, `Game.levelColors`, and `formatBestResult` is now optional. `blockSwapGame.ts` needed no change.
- `Mouse` and `Cheese` draw shapes only and must sit inside an `Svg`. Their view boxes are in their comments. The game picture has its own chunkier cheese, as in the mockup.
- Shared sizes stay as they are, so a few differ slightly from the mockup: the Start button on phones is 76 tall, not 72, and level buttons have a corner radius of 18, not 20.
- `GameFeatureCard` is no longer shown, now that there are two games. It is kept for now.

The rules were checked with a temporary script on 2,000 Mazes per size. Block Swap's Game Details was compared before and after at 320, 390, 700 and 1280 wide: the screenshots are identical. Checked in Chrome only, not on Android or iPhone. `Cheese` is not on any screen until Task 007; its shapes are copied from the mockup file.
