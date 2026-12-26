# Task 029 — Garden Maze: Bigger Maze

## Objective
Move Garden Maze to the full-screen layout. To fill the screen, a Maze is no longer always as wide as it is high: it has more rows on tall windows and more columns on wide ones.

## Context

- [ ] Read .factory/docs/app.md — always; the Garden Maze rules
- [ ] Read .factory/docs/frontend.md — The Game contract
- [ ] Read .factory/docs/database.md — saved results stay valid
- [ ] Read .factory/docs/ux.md — Game (Garden Maze) and Game Details
- [ ] Look at mockups/garden-maze.html in a browser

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

- [ ] New Mazes have the sizes above, on first opening, after Next and after Play again
- [ ] Every Maze is fully connected with no loops, and the Cheese is far enough away: checked over 1000 Mazes per size with a temporary script outside the repo
- [ ] At 390×844 and 1280×800 it matches the mockup, playing and found, apart from the differences in Notes
- [ ] Everything fits without scrolling at 320×568, 568×320, 390×844, 768×1024, 1024×768, 1280×800 and 1920×1080
- [ ] Taps, arrow keys and step buttons go the right way at every size. The Mouse, Cheese and arrows are not stretched
- [ ] Turning the window during play keeps the Maze and the Steps taken
- [ ] Game Details shows the size of the Maze the child will get. Finished levels keep their star
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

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
