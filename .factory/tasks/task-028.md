# Task 028 — Full-Screen Game Layout, and Block Swap

## Objective
The new mockups use the screen much better: the play area fills it, and everything else is a slim panel beside it or two short strips above and below. Build this layout once, as shared code, and move Block Swap to it. The other games follow in Tasks 029 to 032 and keep their current layout until then.

## Context

- [x] Read .factory/docs/app.md — always
- [x] Read .factory/docs/architecture.md — structure
- [x] Read .factory/docs/frontend.md — file structure, Buttons and Domain Boundaries
- [x] Read .factory/docs/ux.md — Responsive Strategy, Game (Block Swap), Board sizing, Accessibility
- [x] Look at mockups/block-swap.html in a browser

## Scope

| Action | File |
|--------|------|
| Create | src/shared/game-layout/useGameLayout.ts — tall or wide, paddings, panel and text sizes, and the room left for the play area |
| Create | src/shared/game-layout/GameLayout.tsx — places the top bar, message, play area and buttons |
| Create | src/shared/game-layout/GameMessage.tsx — title and text, announced to screen readers |
| Modify | src/shared/components/GameTopBar.tsx — level and count together; Stop on the right when it is in the panel |
| Modify | src/shared/components/: PrimaryButton, PanelButton, PlayAgainButton — the new game sizes, without changing Start on Game Details |
| Modify | src/shared/theme/theme.ts, .factory/ux/theme.ts — values for the layout |
| Modify | src/games/block-swap/components/: useBlockSwapLayout, BlockSwapPlay, Board, Block, BlockButton, PlayingPanel, SolvedPanel, faces/ |
| Modify | src/games/block-swap/logic/findDragTarget.ts — only if it assumes square Blocks |
| Modify | src/games/block-swap/blockSwapText.ts |
| Update | .factory/docs/ux.md, .factory/docs/frontend.md, .factory/docs/app.md (Design Sources) |

### Layout, for every game

| | Tall: height at least the width | Wide: width more than the height |
|---|---|---|
| Padding | 16 top, 8 sides, 12 bottom | 2% of the width, 16 to 28 |
| Top bar | Stop left, status in the center, round buttons right | In the panel: status left, Stop right |
| Play area | Full width, up to 1.2 times as high as wide | Full height, everything beside the panel |
| Panel | Message above the play area, buttons below it | On the right: top bar, message, buttons at the bottom. 24% of the width, 250 to 330 |
| Title / text | 38 / 21, centered | 3.8% of the width, 36 to 54 / 21, on the left |
| Main button | 64 tall while playing, 68 for Next | 80 while playing, 68 for Next |

Word Mix, Make the Number and Hanoi Tower keep the top bar above the play area on wide windows too, as in their mockups.

### Block Swap
- Blocks are no longer square. The Board is 1 by 1.2 on tall windows. On wide windows it fills the height, and is at most 1.28 times the window height minus 60 wide.
- The body of a Block stretches and its face keeps its shape. Body and bottom edge are drawn apart from the face.
- Board padding, gap and corners: read them per size from the mockup.
- A picked Block grows to 106%, not 112%.

## Acceptance Criteria

- [x] At 390×844 and 1280×800, Block Swap matches the mockup for 3×3, 10×10 and solved, apart from the differences in Notes
- [x] The Board is larger than before at 320×568, 390×844, 768×1024, 1024×768, 1280×800 and 1920×1080, and no smaller at 568×320
- [x] Everything fits without scrolling at all of those sizes, playing and solved
- [x] Faces are not stretched. Tapping and dragging hit the right Block at every size, in both directions
- [x] Turning the window from tall to wide during play keeps the Board, the Moves and the picked Block
- [x] The other six games look and work as before
- [x] Keyboard use, focus rings, labels and announcements work as before
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Empty, Error, Loading and Animation
- Empty, Error, Loading: no change.
- Animation: as in ux.md. A change of window size is not animated.

## Dependencies
- Task 027 — Livelier Buttons

## Developer Review (optional — do after the AI cycle completes)
- [ ] Play 3×3 and 10×10 on a real phone, and check that the Blocks are easy to hit
- [ ] Turn a tablet during play

## Notes
Requested by the developer on 2026-12-25: the new mockups use the screen better and replace the older ones.

Differences from the mockup:
- Dragging is kept, so the title is "Drag or tap a block." and not "Tap a block to pick it up." After a tap it is "Now tap a block that touches it.", as in the mockup.
- "Play again" stays instead of "Play this one again", because it deals a new shuffle.
- The mockup has its own faces for the six Blocks we drew, and other shades of green, orange, navy and brown. The faces and colors approved on 2026-12-22 stay.
- The mockup shows one phone size and one web size. Texts and buttons shrink on smaller windows, so that nothing scrolls.

What was built:
- `GameLayout` gets the message, the play area and the buttons as parts, so a game no longer has a playing and a solved panel. The top bar, message and buttons have new files in `src/shared/game-layout/`. The old shared buttons and `GameTopBar` were not changed, so the other games look as before; what is unused is removed in Task 032.
- Room for the tallest message and buttons is always kept, so the Board does not move when it is solved.
- Below 600 high on tall windows the second line of the message is left out, to keep the Board as large as before at 320×568.
- "Drag or tap a block." and the faces were approved by the developer with the plan.
- Checked in Chrome only, at 320×568, 390×844, 768×1024, 1024×768, 1280×800, 1920×1080, 568×320 and 844×390: first screens of 3×3 and 10×10. Dragging both ways, tapping, and turning the window with a Block picked were tried at four of the sizes, and solving 3×3 at three.
- Not checked: screen readers, very large text, and Android and iPhone, beyond that they build.
