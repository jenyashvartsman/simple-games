# Task 031 — Hanoi Tower: Bigger Stand

## Objective
Move Hanoi Tower to the full-screen layout. The Stand takes nearly the whole screen, and Hint and Start over become round buttons in the top bar.

## Context

- [ ] Read .factory/docs/app.md — always
- [ ] Read .factory/docs/frontend.md — file structure and Buttons
- [ ] Read .factory/docs/ux.md — Game (Hanoi Tower) and Accessibility
- [ ] Look at mockups/hanoi-tower.html in a browser

## Scope

| Action | File |
|--------|------|
| Create | src/shared/components/icons/: HintIcon.tsx (a light bulb), StartOverIcon.tsx (a round arrow) |
| Modify | src/shared/components/RoundIconButton.tsx — a dark look in the color of the game |
| Modify | src/shared/components/GameTopBar.tsx — round buttons on the right |
| Modify | src/games/hanoi-tower/components/: useHanoiTowerLayout, HanoiTowerPlay, Stand, Ring, PegButton, PlayingPanel, MovedPanel |
| Modify | src/games/hanoi-tower/logic/findRingPlace.ts, and findPegAt.ts if needed |
| Update | .factory/docs/ux.md, .factory/docs/app.md (Design Sources), .factory/docs/frontend.md |

- Tall windows: the Stand is 1 by 1.2, with the title and message above it. When the Tower is moved, the result and buttons are below it.
- Wide windows: the Stand fills the window below the top bar, with the title and message inside it at the top. When the Tower is moved, the result is on the left below it and the buttons on the right.
- In percent of the Stand: Rings are 15, 13 or 11.2 high with 3, 4 or 5 of them. Pegs are 71 high on tall windows, and 68 high and 22 px thick on wide ones. Across, all stays as it is.

## Acceptance Criteria

- [ ] At 390×844 and 1280×800 it matches the mockup for all levels, a dragged Ring and the moved Tower, apart from the differences in Notes
- [ ] The Stand is larger than before at 390×844, 768×1024, 1280×800 and 1920×1080, and no smaller at 320×568 and 568×320
- [ ] Everything fits without scrolling at all of those sizes. No Ring covers the title or message, also when it is lifted
- [ ] Dragging, tapping, Hint and Start over work at every size, and faces are not stretched
- [ ] The round buttons have labels, focus rings and the feedback in ux.md, and are at least 56
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Empty, Error, Loading and Animation
- No change.

## Dependencies
- Task 028 — Full-Screen Game Layout, and Block Swap

## Developer Review (optional — do after the AI cycle completes)
- [ ] Check that a child understands the light bulb and the round arrow

## Notes
Differences from the mockup:
- The top bar shows "Moves N" instead of the level, as before.
- The last buttons stay "Next" or "All games", with "Play again". Start over is hidden once the Tower is moved, because Play again does the same.
