# Task 009 — Word Mix: Play

## Objective
Make Word Mix fully playable: tapping Letters into place, taking them back, Hint, the wrong and solved states, moving through 5 Words, saving the finished level, and going to the next level.

## Context

- [x] Read .factory/docs/app.md — Word Mix rules, added in Task 008
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md
- [x] Check mockups/word-mix.html (open in a browser)

## Scope

| Action | File |
|--------|------|
| Create | src/games/word-mix/state/ — wordMixReducer, useWordMixSession |
| Create | src/games/word-mix/components/ — WordPlaces, LetterMix, LetterTile, PlayingPanel, SolvedPanel, useWordMixLayout |
| Modify | src/games/word-mix/components/WordMixPlay.tsx — replaces the temporary screen |
| Modify | src/shared/components/GameTopBar.tsx — optional short text on the right, for the word count |
| Modify | src/shared/theme/theme.ts, .factory/ux/theme.ts and src/shared/motion/useGameMotion.ts — a duration for the shake |
| Update | .factory/docs/ux.md and frontend.md — if details change while building |
| Update | README.md — features |

## Acceptance Criteria

### Functional (happy path)
- [x] Tapping a Letter puts it in the first empty Place and leaves a faded gap in the Mix. Tapping a placed Letter takes it back to the same gap
- [x] When all Places are full but wrong, the row shakes and the text says "Not quite! Tap a letter to take it back."
- [x] Hint works at any time before the Word is solved, including when all Places are full but wrong
- [x] A solved Word turns green and shows "You got it!" and a large "Next word" button. Its Letters can no longer be taken back
- [x] The top bar shows the level name in the center and the word count on the right, such as "1/5"
- [x] After the fifth Word the large button is "Next: Medium", or "All games" after Hard, with a smaller "Play again" button
- [x] The finished level is saved once, only after the fifth Word, and its button in Game Details then shows a star, also after closing and reopening the app
- [x] "Next: Medium" opens the next level and saves it as the last level; "Play again" picks new Words at the same level
- [ ] Stop and the device Back button return to Game Details, even after several levels
- [x] Both rows of Letters fit on screen at every level: at 320 wide, in phone landscape, and at 1280 wide
- [x] Matches the mockup at 390 and 1280 wide, apart from the differences listed in Notes
- [x] On the web, the game can be played by keyboard with a visible focus ring, and focus is not lost when a Letter moves
- [ ] With a screen reader, Letters have labels such as "Letter F" and "Take back F", the count reads "Word 1 of 5", and the wrong and solved messages are announced. The answer is never read out before the Word is solved

### Empty state
- [x] Empty Places are shown with a dashed outline, and the text says "Tap the letters in order."

### Error state
- [x] An unknown level goes to the Games Directory; if saving fails, the child still sees the win screen

### Loading state
- [x] Not applicable: Words appear at once

### Animation
- [x] The row shakes for 400 ms when the Word is wrong; no shake with reduced motion, only the text. It never delays a tap. Letters move at once, as in the mockup. No confetti, no sound

### Technical
- [x] Works offline in the web build (`npm run build:web`)
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 008 — Word Mix: Art and Rules

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Play Easy to a win, tap Next, then Stop, and check the star
- [ ] Try Hard on a real phone: are the Letters easy to tap?
- [ ] Watch a child who is starting to read: do they find Hint when stuck?

## Notes

**Proposed differences from the mockup, to confirm in review**
- After the last Word, the win screen works like the other games: Next or "All games", plus "Play again". The mockup has one button, which becomes "Play again" after Hard.
- There is no Start over button, as in the mockup. Letters can be taken back one by one instead. Core feature 6 in app.md says a level can be started over at any time, so note this exception there.
- Stopping partway through the 5 Words does not save them. The next visit starts at word 1 with new Words.

**From the mockup**
- Background #B93A2B. Letter tile #FFF4DC with edge #E0C692 and #35193E letters; solved #8FE3AE with edge #3FA766. Empty Place #8C2519 with a 4 px dashed #E9A79C outline. Used gap #8C2519 at 35%. Hint button #8C2519 with white text. "You got it!" #FFD23F.
- Largest tile size for Easy / Medium / Hard: 104 / 64 / 46 on phones, 140 / 116 / 96 on wide windows. Corner radius 22% of the tile, bottom edge 9%.
- Gap between tiles: 6 on phones, 12 on wide windows.
- The layout is one centered column at every width, not side by side like the other games.

**Implementation**
- Keep the 5 Words, their Mixes, the current Word and its Places in the reducer. Work out solved and wrong; never store them.
- Seven Letters at 320 wide are about 36 px each, like 10×10 blocks. The gap between tiles should be tappable too.
- Replace the current route when going to the next level, as in Task 004.
- No new packages are needed.

**Completed 2026-12-23.**

Decisions:
- Added `components/useLetterFocus.ts`, which is not in the scope table. The button just used is often gone after a move, so it moves keyboard focus on. It does nothing for mouse and touch. `wordMixText`, `wordMixColors` and `wordMixLevels` also changed.
- On short screens the tiles and the space between rows shrink, so both rows, the message and Hint fit without scrolling, down to 568×320.
- Where the wrong message needs two lines, as at 320 wide, that room is always kept, so the Letters do not jump.
- Once solved, the row reads "Your word: fox" to screen readers.
- The large yellow button is the shared one, so it is 76 tall on phones, not 72 as in the mockup. The focus ring is the app's pink, not white.

Not ticked, because only part could be checked here:
- Back: Stop after three levels, and the browser's Back button, return to Game Details. The Android Back button was not tried.
- Screen reader: labels, the count and the live message area were checked in Chrome's accessibility tree, and the answer is not in it before the Word is solved. No real screen reader was used.

Checked with temporary scripts in Chrome only, not on Android or iPhone: all levels at 320, 390, 568, 700, 844 and 1280 wide, full play through all three levels, saving once and after a page reload, a failing save, keyboard play, the shake with and without reduced motion, and offline play. Compared side by side with the mockup at 390 and 1280.
