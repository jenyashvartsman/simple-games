# Task 014 — Finish the Picture: More Pictures

## Objective
Add 27 Pictures to Finish the Picture, so each level has twelve, and pick 3 at random each time a level starts. Also make the drawing cursor easy to see. All of it was asked for by the developer after Task 013.

## Context

- [x] Read .factory/docs/app.md — Finish the Picture rules
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/docs/ux.md

## Scope

| Action | File |
|--------|------|
| Create | src/games/finish-the-picture/pictures/ — star, mushroom, balloon, kite, apple, ghost, umbrella, bell, pear; bunny, snowman, crown, bear, frog, pig, turtle, dog, pumpkin; penguin, ladybug, car, monster, cake, bee, truck, lion, gift |
| Create | src/games/finish-the-picture/logic/pickPictures.ts |
| Create | src/games/finish-the-picture/components/pencilCursor.ts |
| Modify | src/games/finish-the-picture/ — finishThePictureLevels, finishThePictureText, state/, components/Sheet |
| Update | .factory/docs/app.md, ux.md, frontend.md, README.md |

## Acceptance Criteria
- [x] Each level has twelve Pictures, all drawn in the same style, half and finished
- [x] Opening a level and Play again pick 3 different Pictures at random
- [x] For every Picture, drawing exactly along the Missing Half gets 3 Stars, half of it gets 2, one dot gets 1, and scribbling gets fewer than 3
- [x] With a mouse, the cursor over the Sheet is a pencil that draws from its tip
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 013 — Finish the Picture: Play (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Do you like the 27 new Pictures?
- [ ] Is each new Picture in the right level?
- [ ] Is the pencil cursor easy to see with your mouse?

## Notes
**Completed 2026-12-23.**

- The 27 new Pictures are not in the mockup.
- The next Play Session can include Pictures from the one before, as with the Words in Word Mix.
- The save format does not change: a level is still 3 Pictures and up to 9 Stars.
- Checked in Chrome only, on the exported web build: all 36 Pictures were drawn over 42 Play Sessions, with no Picture twice in one session.
