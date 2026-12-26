# Task 026 — Make the Number: Drag Numbers and Signs

## Objective
Let the child drag Numbers and Signs into any matching Place of the Answer, move them between Places, and drag them out again. Tapping keeps working as it does now.

## Context

- [x] Read .factory/docs/app.md — Make the Number rules
- [x] Read .factory/docs/frontend.md — folder structure and domain boundaries
- [x] Read .factory/docs/ux.md — Game (Make the Number), Motion, Accessibility
- [x] Read src/shared/drag/useDrag.ts and Task 025 — the same rules for Letters

## Rules

- A Number can be dropped on any **Place** for a Number, and a Sign on any Place for a Sign. A Number never goes into a Place for a Sign, or the other way round.
- A Number dragged from the Numbers into a full Place sends the Number there back. A Sign replaces the Sign there.
- Dragged from one Place to another, it moves there. If that Place is full, the two change places.
- Dragged out of the Answer and dropped elsewhere, it is taken back. One that was not in the Answer goes back to where it was.
- A Sign can be used many times, so one stays among the Signs to pick from while another is dragged.
- The drop does not have to be exact: the closest matching Place counts when the middle of the dragged Number or Sign is less than one Number tile from the middle of that Place.
- At Easy the Signs stay where they are and cannot be dragged.
- Tapping and Hints work as before. A solved Puzzle cannot be dragged.

## Scope

| Action | File |
|--------|------|
| Create | src/games/make-the-number/logic/dropNumber.ts, dropSign.ts |
| Create | src/games/make-the-number/logic/findClosestPlace.ts |
| Modify | src/games/make-the-number/state/makeTheNumberReducer.ts, useMakeTheNumberSession.ts |
| Modify | src/games/make-the-number/components/MakeTheNumberPlay.tsx, AnswerRow.tsx, NumberTiles.tsx, NumberTile.tsx, SignButtons.tsx, SignButton.tsx |
| Modify | src/games/make-the-number/makeTheNumberText.ts |
| Update | .factory/docs/app.md, ux.md, frontend.md, README.md |

## Acceptance Criteria

- [x] A Number can be dragged into any Place for a Number, and a Sign into any Place for a Sign
- [x] A Number dropped near a Place for a Sign goes to the closest Place for a Number, or back
- [x] Dropping on a full Place, and dragging between two Places, follow the rules above
- [x] Dragging out of the Answer takes a Number or Sign back
- [x] The Place it would go into is bright during the Drag
- [x] The dragged Number or Sign is in front of everything and is never cut off
- [x] At Easy the Signs cannot be dragged
- [x] A Puzzle can be solved by dragging, and by mixing dragging and tapping
- [x] Changing one full but wrong Answer into another by dragging shakes the Answer again and updates what it makes
- [x] A Hint works when there are empty Places in the middle of the Answer
- [x] A Drag never also counts as a tap; tapping, Tab and Enter work as before, including where the focus goes
- [x] Dragging works at Easy, Medium and Master, at 390 and 1280 wide and in phone landscape, where the Answer has one or two lines, and nothing new needs scrolling
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Empty, Error, Loading and Animation
- **Empty, Error, Loading:** nothing new.
- **Interrupted drag:** the Number or Sign goes back to where it was.
- **Animation:** a dragged Number or Sign follows the finger at once, with a shadow. It is in its Place, or back, at once after letting go.

## Dependencies
- Task 011 — Make the Number: Play (done)
- Task 024 — Block Swap: Drag Blocks
- Task 025 — Word Mix: Drag Letters

## Developer Review (optional — do after the AI cycle completes)
- [ ] Drag Numbers and Signs at Master on a real phone, where the Answer has two lines
- [ ] Check that the Signs, which are small, are easy to grab

## Notes
Requested by the developer on 2026-12-25.

Planned differences from `mockups/make-the-number.html`, which has tapping only:
- Dragging is added, and tapping stays.
- Message: "Drag or tap three numbers and two signs." instead of "Tap three numbers and two signs." When wrong: "That makes 19. Try changing it." instead of "Tap to change it." Check that they take no more lines than `useMakeTheNumberLayout` allows, or shorten them.
- Word Mix and Make the Number have similar rules, but games never import each other. Only the touch handling in `src/shared/drag/` is shared.

**Completed 2026-12-25.** Checked in Chrome only, with an emulated touch screen at 390×844 (Easy, Medium, Master), 320×568 (Master) and 568×320 (Expert), and a mouse at 1280×800 (Easy, Master). Not checked on Android or iPhone.

- `src/shared/drag/findClosest.ts` finds the closest Place, so there is no `findClosestPlace.ts` here.
- New `NumberFace.tsx` and `SignFace.tsx`: the look of a Number and a Sign, shared by the buttons and the dragged copy. `moveBetweenPlaces.ts` holds what Numbers and Signs have in common.
- The Places are measured on the screen during a Drag, because the Answer can have one or two lines, or be next to the Numbers.
- The new messages take no more lines than the layout allows.
- An interrupted drag, such as by a phone call, was not tried.
