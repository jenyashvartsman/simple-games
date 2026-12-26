# Task 030 — Finish the Picture and Connect the Dots: Bigger Sheet

## Objective
Move the two drawing games to the full-screen layout. They have the same Sheet, so they change together.

## Context

- [ ] Read .factory/docs/app.md — always
- [ ] Read .factory/docs/frontend.md — file structure
- [ ] Read .factory/docs/ux.md — both games
- [ ] Look at mockups/finish-the-picture.html and mockups/connect-the-dots.html in a browser

## Scope

| Action | File |
|--------|------|
| Modify | src/games/finish-the-picture/components/: useFinishThePictureLayout, FinishThePicturePlay, Sheet, PlayingPanel, FinishedPanel, StarRow |
| Modify | src/games/connect-the-dots/components/: useConnectTheDotsLayout, ConnectTheDotsPlay, Sheet, PlayingPanel, FoundPanel |
| Update | .factory/docs/ux.md, .factory/docs/app.md (Design Sources), .factory/docs/frontend.md |

- The white paper fills the play area: 1 by 1.2 on tall windows, the full height on wide ones. Corner radius 30, or 40 on wide windows.
- The 400 by 400 Sheet is a square in the middle of the paper, as large as fits. Positions, the Guide, Stars and all distances in the rules stay measured on it.
- Finish the Picture: Undo and a Done twice as wide in one row below the paper; on wide windows Done above Undo in the panel. Stars are 56 on tall and 76 on wide windows, above the result.
- Connect the Dots: Hint is 56 tall on tall windows, 72 on wide ones.

## Acceptance Criteria

- [ ] At 390×844 and 1280×800 both match their mockups, playing and finished, apart from the differences in Notes
- [ ] The Sheet is larger than before at 390×844, 768×1024, 1280×800 and 1920×1080, and no smaller at 320×568 and 568×320
- [ ] Everything fits without scrolling at all of those sizes, and the paper does not move or change size when a picture is finished
- [ ] Lines follow the finger exactly, and a Line that leaves the Sheet stays on its edge
- [ ] Dots join by tap, by drawing through them and by keyboard at every size
- [ ] Stars are counted as before
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Empty, Error, Loading and Animation
- No change.

## Dependencies
- Task 028 — Full-Screen Game Layout, and Block Swap

## Developer Review (optional — do after the AI cycle completes)
- [ ] Draw a picture on a real phone and check that the hand does not press Undo or Done

## Notes
Differences from the mockups:
- After the third picture the smaller button stays "Play again", as before.
- The pencil cursor stays instead of the crosshair.
