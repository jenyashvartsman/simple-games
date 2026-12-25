# Task 019 — Hanoi Tower: Art and Rules

## Objective
Add Hanoi Tower as the seventh game, up to the point of playing it: its scope and rules in the docs, its picture, three levels, the rules for moving Rings, its Game Details, and its card in the Games Directory. Task 020 makes it playable.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/architecture.md
- [x] Read .factory/docs/frontend.md — the Game contract and "Adding a game"
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md — the save format does not change
- [x] Check mockups/hanoi-tower.html (open in a browser)

### Hanoi Tower rules
To be added to app.md in this task.

- A **Tower** is a stack of **Rings** of different sizes, the biggest at the bottom. There are three **Pegs**. The Tower starts on the first Peg, and the last one is the **Star Peg**.
- There are three levels: Easy has 3 Rings, Medium 4 and Hard 5.
- Only the **Top Ring** of a Peg can be picked up. It can go on an empty Peg or on a bigger Ring, never on a smaller one.
- Each Ring put on another Peg counts as one **Move**. Putting it back where it was does not.
- The child can drag a Ring to a Peg, or tap a Ring to pick it up and then tap a Peg. Tapping its own Peg puts it down again.
- A Ring dropped on a smaller one goes back to where it was, and the child is told why. There is no penalty, and it is not a Move.
- A **Hint** shows the best next Move from any position: it marks the Ring and the Peg to put it on, until a Ring is moved. Hints are unlimited and free.
- The Tower is **moved** when all Rings are on the Star Peg. The level is then finished. Its Result is the number of Moves; fewer is better.
- The **Fewest Moves** possible are 7 at Easy, 15 at Medium and 31 at Hard. The result says whether the child did it in that many.
- **Start over** and **Play again** both put the Tower back on the first Peg. Nothing is random.

## Scope

| Action | File |
|--------|------|
| Create | src/games/hanoi-tower/ — hanoiTowerGame, hanoiTowerText, hanoiTowerLevels, hanoiTowerColors |
| Create | src/games/hanoi-tower/logic/ — tower.types, buildTower, findTopRing, canPutRing, moveRing, findBestMove, countFewestMoves, isTowerMoved |
| Create | src/games/hanoi-tower/components/ — HanoiTowerPicture, HanoiTowerHowToPlay, RingFace, HanoiTowerPlay (temporary) |
| Modify | src/games/gamesDirectory.ts |
| Update | .factory/docs/app.md, ux.md, frontend.md, README.md |

## Acceptance Criteria

### Functional (happy path)
- [x] The Games Directory shows Hanoi Tower as the seventh card: 2 columns on phones, 3 from 700 wide
- [x] All cards are readable and nothing is cut off at 320, 390, 700 and 1280 wide
- [x] Game Details matches the mockup at 390 and 1280 wide: picture, text, three level buttons in one row ("Easy" over "3 rings"), and indigo level colors
- [x] The game id is `hanoi-tower`; level ids are `easy`, `medium` and `hard`
- [x] The game picture matches the mockup art
- [x] The shell contains no Hanoi Tower names or rules

### Rules
- [x] In every position that can be reached at every level, the same Rings can go on the same Pegs as in the mockup's own code
- [x] In every such position, the Hint is the same as the mockup's, is allowed, and following Hints finishes in the fewest Moves possible from there
- [x] The Fewest Moves are 7, 15 and 31

### Empty state
- [x] With nothing finished, the level buttons show no stars

### Error state
- [x] An unknown Hanoi Tower level in the web address goes to the Games Directory

### Loading state
- [x] Not applicable: the art ships inside the app

### Animation
- [x] Only the existing screen fade; instant with reduced motion

### Docs
- [x] app.md: vision, target user, journey, domain model, core features, out of scope and design sources include Hanoi Tower
- [x] ux.md: Hanoi Tower screens, colors, motion and accessibility
- [x] frontend.md: folder tree and state. README.md: summary and features

### Technical
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 018 — Web Version on GitHub Pages (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Compare the directory and Hanoi Tower's Game Details with the mockup

## Notes

**From the mockup**
- Card: "Move the tower, ring by ring." Details: "Move the tower to the star, one ring at a time. A big ring can’t sit on a small one!" Level details: "3 rings", "4 rings", "5 rings".
- Picture label: "Colorful rings with faces on three pegs, one ring moving to the peg with a star". Picture background #4B3BB3.
- Level buttons: selected #2E2380 with white text; unselected #E9E6FB with #2E2380 text.
- Rings, smallest first, face / edge: red #F0433A / #B92A22, yellow #FFD23F / #D9A514, blue #1B9AD6 / #11719F, green #3DBE6B / #27894A, pink #FF9CC6 / #D96A9C. Pegs #E8AE62, stand #8A4B22.

**Differences from the mockup, confirmed by the developer on 2026-12-24**
- A finished level shows a star and the fewest Moves so far, as in Block Swap. The mockup saves nothing.
- Tapping works as well as dragging. In the mockup a tap does nothing, and dragging is hard for some young children.

**Implementation**
- Until Task 020, `HanoiTowerPlay` is a plain screen with a working Stop button.
- Check the rules with a temporary script. Do not add automated tests.
- No new packages are needed.

**Completed 2026-12-24.**

- A temporary script went through all 351 positions of the three levels. The Rings that can move, where they can go, and the Hint are the same as in the mockup's own code, and following Hints is always the shortest way.
- The star on the base is its own component, `PegStar`, because the picture and the game both use it.
- The mockup's picture has the faces 3 lower in their frame than its game. `RingFace` uses the game's place, and the picture moves it down.
- At 320×568 Game Details scrolls to reach Start, as in the other games.

Checked in Chrome only, on the exported web build with reduced motion on, not on Android or iPhone.
