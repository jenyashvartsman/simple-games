# Task 029 — Garden Maze: Bigger Maze

## Objective
Move Garden Maze to the full-screen layout. To fill the screen, a Maze is no longer always as wide as it is high: it has more rows on tall windows and more columns on wide ones.

## Context

- [x] Read .factory/docs/app.md — always; the Garden Maze rules
- [x] Read .factory/docs/frontend.md — The Game contract
- [x] Read .factory/docs/database.md — saved results stay valid
- [x] Read .factory/docs/ux.md — Game (Garden Maze) and Game Details
- [x] Look at mockups/garden-maze.html in a browser

## Scope

| Action | File |
|--------|------|
| Modify | src/games/garden-maze/gardenMazeLevels.ts, gardenMazeText.ts |
| Modify | src/games/garden-maze/logic/ — a Maze has columns and rows instead of one size: maze.types, findPlace, growMaze, hideCheese, findNeighbors, findTapDirection, findVisibleMaze |
| Modify | src/games/garden-maze/state/ |
| Modify | src/games/garden-maze/components/: useGardenMazeLayout, GardenMazePlay, Maze, Path, Walls, StepButton, WalkingMouse, PlayingPanel, FoundPanel |
| Modify | src/games/game.types.ts, src/screens/game-details/LevelButton.tsx — a level's detail can differ between tall and wide windows |
| Update | .factory/docs/app.md, ux.md, frontend.md |

### Rules
- A **Maze** is a grid of **Squares**, in columns by rows:

| Level | Tall window | Wide window |
|---|---|---|
| Easy | 5×6 | 6×5 |
| Medium | 7×8 | 9×7 |
| Hard | 9×11 | 13×10 |

- The window decides when the Maze is made. A Maze that is being played keeps its shape when the window turns, and is drawn as large as fits.
- All other rules stay: one route between any two Squares, a random start, and the Cheese hidden at least half of the longest walk away.

## Acceptance Criteria

- [x] New Mazes have the sizes above, on first opening, after Next and after Play again
- [x] Every Maze is fully connected with no loops, and the Cheese is far enough away: checked over 1000 Mazes per size with a temporary script outside the repo
- [x] At 390×844 and 1280×800 it matches the mockup, playing and found, apart from the differences in Notes
- [x] Everything fits without scrolling at 320×568, 568×320, 390×844, 768×1024, 1024×768, 1280×800 and 1920×1080
- [x] Taps, arrow keys and step buttons go the right way at every size. The Mouse, Cheese and arrows are not stretched
- [x] Turning the window during play keeps the Maze and the Steps taken
- [x] Game Details shows the size of the Maze the child will get. Finished levels keep their star
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Empty, Error, Loading and Animation
- No change.

## Dependencies
- Task 028 — Full-Screen Game Layout, and Block Swap

## Developer Review (optional — do after the AI cycle completes)
- [ ] Finish a Hard Maze on a phone and on a computer, and check that it is not too long

## Notes
Differences from the mockup:
- The Cheese stays hidden until the Mouse reaches it, and it and the start are in random Squares, as before.
- "Play again" stays instead of "Play this one again", because it makes a new Maze.

Hard is now 99 Squares on tall windows and 130 on wide ones, where it was 100.

What was built:
- `isStretched` in `useGameLayout` gives Block Swap and Garden Maze the same widest play area.
- A script made 1000 Mazes of each size: all are connected without loops, with the Cheese far enough away. The average walk straight to the Cheese is 13 Steps at Easy, 23 to 26 at Medium, and 37 on tall and 48 on wide windows at Hard.
- Checked in Chrome only: first screens of all levels at the seven sizes. Whole Mazes were walked at 390×844, 1280×800, 320×568 and 568×320, by turns with clicks and arrow keys, turning the window on the way. Next and Play again after a turn make a Maze of the new shape.
- Not checked: screen readers, very large text, and Android and iPhone, beyond that they build.
