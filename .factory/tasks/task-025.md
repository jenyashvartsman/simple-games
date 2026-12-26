# Task 025 — Word Mix: Drag Letters

## Objective
Let the child drag a Letter into any Place, move it between Places, and drag it out again. Tapping keeps working as it does now.

## Context

- [x] Read .factory/docs/app.md — Word Mix rules
- [x] Read .factory/docs/frontend.md — folder structure and domain boundaries
- [x] Read .factory/docs/ux.md — Game (Word Mix), Motion, Accessibility
- [x] Read src/shared/drag/useDrag.ts — from Task 024

## Rules

- A Letter dragged from the Mix goes into the **Place** it is dropped on, which does not have to be the first empty one.
- If that Place is full, the Letter in it goes back to the Mix.
- A Letter dragged from one Place to another moves there. If that Place is full, the two Letters change places.
- A Letter dragged from a Place and dropped away from the Places goes back to the Mix. One from the Mix goes back to where it was.
- The drop does not have to be exact: the closest Place counts when the middle of the Letter is less than one tile from the middle of that Place.
- Tapping works as before: a Letter in the Mix goes to the first empty Place, and one in a Place goes back.
- A solved Word cannot be dragged. Hints work as before, also with empty Places between the Letters.

## Scope

| Action | File |
|--------|------|
| Create | src/games/word-mix/logic/dropLetter.ts — puts a Letter in a chosen Place |
| Create | src/games/word-mix/logic/findClosestPlace.ts |
| Modify | src/games/word-mix/state/wordMixReducer.ts, useWordMixSession.ts |
| Modify | src/games/word-mix/components/WordMixPlay.tsx, WordPlaces.tsx, LetterMix.tsx, LetterTile.tsx |
| Modify | src/shared/motion/useShake.ts — only if needed to shake again for a second wrong Word |
| Modify | src/games/word-mix/wordMixText.ts |
| Update | .factory/docs/app.md, ux.md, frontend.md, README.md |

## Acceptance Criteria

- [x] A Letter can be dragged from the Mix into any empty Place
- [x] Dropping on a full Place sends its Letter back to the Mix
- [x] Dragging between two full Places makes the Letters change places
- [x] Dragging a Letter out of the Places takes it back; a Letter from the Mix dropped elsewhere goes back
- [x] The Place a Letter would go into is bright during the Drag
- [x] The dragged Letter is in front of everything and is never cut off
- [x] The Word can be solved by dragging, and by mixing dragging and tapping
- [x] Changing one full but wrong Word into another by dragging shakes the row again
- [x] A Hint gives the right Letter when there are empty Places between Letters
- [x] Two of the same Letter, as in PANDA, can be dragged separately
- [x] A Drag never also counts as a tap; tapping, Tab and Enter work as before, including where the focus goes
- [x] Dragging works with 3, 5 and 7 Letters, at 320, 390 and 1280 wide, and nothing new needs scrolling
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Empty, Error, Loading and Animation
- **Empty, Error, Loading:** nothing new.
- **Interrupted drag:** the Letter goes back to where it was.
- **Animation:** a dragged Letter follows the finger at once, with a shadow. A dropped Letter is in its Place at once. One dropped elsewhere goes back at once.

## Dependencies
- Task 009 — Word Mix: Play (done)
- Task 024 — Block Swap: Drag Blocks

## Developer Review (optional — do after the AI cycle completes)
- [ ] Drag Letters at Hard on a real small phone, where tiles are 46 wide or less
- [ ] Check that the finger does not hide the Letter too much

## Notes
Requested by the developer on 2026-12-25.

Planned differences from `mockups/word-mix.html`, which has tapping only:
- Dragging is added, and tapping stays.
- Message: "Drag or tap the letters into order." instead of "Tap the letters in order." When wrong: "Not quite! Move a letter, or tap it to take it back." Check that it takes no more lines than `useWordMixLayout` allows, or shorten it.
- How to play: "Drag or tap them into the right order" instead of "Tap them in the right order".

**Completed 2026-12-25.** Checked in Chrome only, with an emulated touch screen at 320×568 (Easy, Hard) and 390×844 (Medium), and a mouse at 1280×800 (Medium, Hard). Not checked on Android or iPhone.

- The wrong message is "Not quite! Move or tap a letter." The planned one would need a second line on a 390 wide phone.
- Which Place is closest is worked out by `src/shared/drag/findClosest.ts`, so there is no `findClosestPlace.ts` here. Make the Number needs the same.
- New `LetterFace.tsx`: the look of a Letter, shared by the tile and the dragged copy.
- `useShake` now shakes for every wrong answer, also when one follows another. Make the Number uses it too.
- In Chrome, a quick flick made the next tap do nothing. `useDrag.ts` now keeps the touch from the browser. This also fixes it for Block Swap, which was checked again.
