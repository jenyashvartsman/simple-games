# Task 031 — Hanoi Tower: Bigger Stand

## Objective
Move Hanoi Tower to the full-screen layout. The Stand takes nearly the whole screen, and Hint and Start over become round buttons in the top bar.

## Context

- [x] Read .factory/docs/app.md — always
- [x] Read .factory/docs/frontend.md — file structure and Buttons
- [x] Read .factory/docs/ux.md — Game (Hanoi Tower) and Accessibility
- [x] Look at mockups/hanoi-tower.html in a browser

## Scope

| Action | File |
|--------|------|
| Create | src/shared/components/icons/: HintIcon.tsx (a light bulb), StartOverIcon.tsx (a round arrow) |
| Modify | src/shared/components/RoundIconButton.tsx — a dark look in the color of the game |
| Create | src/shared/game-layout/StackedGameLayout.tsx — the top bar with everything else below it |
| Modify | src/shared/game-layout/PlayTopBar.tsx — round buttons on the right |
| Modify | src/games/hanoi-tower/components/: useHanoiTowerLayout, HanoiTowerPlay, Stand, Ring, PegButton, PlayingPanel, MovedPanel |
| Modify | src/games/hanoi-tower/logic/findRingPlace.ts, and findPegAt.ts if needed |
| Update | .factory/docs/ux.md, .factory/docs/app.md (Design Sources), .factory/docs/frontend.md |

- Tall windows: the Stand is 1 by 1.2, with the title and message above it. When the Tower is moved, the result and buttons are below it.
- Wide windows: the Stand fills the window below the top bar, with the title and message inside it at the top. When the Tower is moved, the result is on the left below it and the buttons on the right.
- In percent of the Stand: Rings are 11.5, 11 or 10.5 high with 3, 4 or 5 of them on tall windows, and 15, 13 or 11.2 on wide ones. Pegs are 71 high on tall windows, and 68 high and 22 px thick on wide ones. On tall windows the smallest Ring is 18 wide instead of 15.

## Acceptance Criteria

- [x] At 390×844 and 1280×800 it matches the mockup for all levels, a dragged Ring and the moved Tower, apart from the differences in Notes
- [x] The Stand is larger than before at 390×844, 768×1024, 1280×800 and 1920×1080, and no smaller at 320×568 and 568×320
- [x] Everything fits without scrolling at all of those sizes. No Ring covers the title or message, also when it is lifted
- [x] Dragging, tapping, Hint and Start over work at every size, and faces are not stretched
- [x] The round buttons have labels, focus rings and the feedback in ux.md, and are at least 56
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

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

What was built:
- Correction: the plan gave the Ring heights of wide windows for both. Tall windows have flatter Rings and a wider smallest one, as in the mockup.
- On wide windows a lifted Ring stops below the message. In the mockup it covers the message on the middle Peg.
- The result is announced from a region that is always there, because browsers may skip one that has just appeared.
- Checked in Chrome only: whole Towers moved by turns with dragging, clicking and keyboard at 390×844, 320×568, 768×1024, 1280×800, 1920×1080, 568×320, 844×390 and 1024×768, 16 games in all. Every Move was compared with the text on the screen: no Ring covered it or left the Stand. Hint, Start over and Play again worked.
- Not checked: fingers, screen readers, very large text, and Android and iPhone, beyond that they build. Three-digit Moves at 320 wide may wrap in the top bar.
