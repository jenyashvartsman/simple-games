# Task 030 — Finish the Picture and Connect the Dots: Bigger Sheet

## Objective
Move the two drawing games to the full-screen layout. They have the same Sheet, so they change together.

## Context

- [x] Read .factory/docs/app.md — always
- [x] Read .factory/docs/frontend.md — file structure
- [x] Read .factory/docs/ux.md — both games
- [x] Look at mockups/finish-the-picture.html and mockups/connect-the-dots.html in a browser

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

- [x] At 390×844 and 1280×800 both match their mockups, playing and finished, apart from the differences in Notes
- [x] The Sheet is larger than before at 390×844, 768×1024, 1280×800 and 1920×1080, and no smaller at 320×568 and 568×320
- [x] Everything fits without scrolling at all of those sizes, and the paper does not move or change size when a picture is finished
- [x] Lines follow the finger exactly, and a Line that leaves the Sheet stays on its edge
- [x] Dots join by tap, by drawing through them and by keyboard at every size
- [x] Stars are counted as before
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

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

What was built:
- `src/shared/art/paper.ts` has the size of the paper and the place of the Sheet on it, for both games.
- The space around the Sheet is new: a Line cannot start far out there, but one that goes there stays on the edge of the Sheet. In Connect the Dots, the line follows the finger over the whole paper.
- On the shortest windows, Undo and Done stay in one row and the general instruction of Connect the Dots is left out.
- Checked in Chrome only, with a mouse and the keyboard: three pictures in a row at the six sizes in both games. Joined by tap, by drawing through and by keyboard; Lines followed the mouse; the paper stayed still; a double tap on Done did not skip the result.
- Not checked: fingers and palms, screen readers, very large text, and Android and iPhone, beyond that they build.
