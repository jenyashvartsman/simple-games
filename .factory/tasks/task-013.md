# Task 013 — Finish the Picture: Play

## Objective
Make Finish the Picture fully playable at all three levels: drawing with a finger, pen or mouse, Undo, Done, the finished Picture with its Stars, drawing it again, moving through 3 Pictures, saving the best total, and going to the next level.

## Context

- [x] Read .factory/docs/app.md — Finish the Picture rules, added in Task 012
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md
- [x] Check mockups/finish-the-picture.html (open in a browser)

## Scope

| Action | File |
|--------|------|
| Create | src/games/finish-the-picture/state/ — finishThePictureReducer, useFinishThePictureSession |
| Create | src/games/finish-the-picture/components/ — Sheet, HalfPicture, WholePicture, Guide, DrawnLines, FinishedDetails, PlayingPanel, FinishedPanel, StarRow, useFinishThePictureLayout |
| Modify | src/games/finish-the-picture/components/FinishThePicturePlay.tsx — replaces the temporary screen |
| Modify | src/shared/components/PrimaryButton.tsx — can be shown as not ready yet, for Done |
| Modify | src/shared/theme/theme.ts, .factory/ux/theme.ts and src/shared/motion/useGameMotion.ts — duration for the Details to appear |
| Update | .factory/docs/ux.md and frontend.md — if details change while building |
| Create | src/shared/components/isUsingKeyboard.ts — taken out of Word Mix and Make the Number, now used by three games |
| Update | README.md |

## Acceptance Criteria

### Functional (happy path)
- [x] Drawing on the Missing Half leaves a smooth Line in the Picture's color, right under the finger, with a mouse and with touch
- [x] Lines stay on the Missing Half. Touching the left half does nothing, and drawing never scrolls the page
- [x] A second finger or a palm on the Sheet does not disturb the Line
- [x] Undo takes back the last Line. Undo and Done are faded and do nothing while there are no Lines
- [x] Easy shows a dotted line, Medium a few dots, and Hard nothing, with the texts "Follow the dotted line.", "Join the dots." and "Look at the left side and copy it."
- [x] Done colors in the whole Picture, keeps the child's Lines, shows the Details, 1 to 3 Stars, and "Nice drawing!", "Great drawing!" or "What a match!". Nothing more can be drawn
- [x] "Next picture" opens the next one; "Draw it again" clears the same one, and never lowers its Stars
- [x] The top bar shows the level name in the center and the count on the right, such as "1/3"
- [x] After the third Picture the large button is "Next: Medium", or "All games" after Hard, with a smaller "Play again" button
- [x] The total of Stars is saved once, only after the third Picture. Its level button then shows a star and the best total, also after closing and reopening the app, and a lower total does not replace it
- [x] "Next: Medium" opens the next level and saves it as the last level; "Play again" starts the same level at its first Picture
- [x] A quick double tap on Done or Next skips nothing
- [ ] Stop and the device Back button return to Game Details, even after several levels
- [x] The Sheet, texts and buttons all fit without scrolling, while drawing and when finished: at 320×568, 390×844, phone landscape and 1280×800
- [x] All nine Pictures match the mockup, half and finished, at 390 and 1280 wide
- [x] On the web, Undo, Done, Next and Stop work by keyboard with a visible focus ring, and focus is not lost after Done
- [ ] With a screen reader, the Sheet reads "Half of a heart", then "Your finished heart", the count reads "Picture 1 of 3", and the result with its Stars is announced

### Empty state
- [x] With nothing drawn, the text says what to do, and Undo and Done are faded

### Error state
- [x] An unknown level goes to the Games Directory; if saving fails, the child still sees the result

### Loading state
- [x] Not applicable: Pictures appear at once

### Animation
- [x] The Details appear in 350 ms, growing slightly; at once with reduced motion. It never delays a tap. No confetti, no sound

### Technical
- [x] Works offline in the web build (`npm run build:web`)
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 012 — Finish the Picture: Art and Rules

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Draw on a real phone and tablet: does the Line follow the finger without delay?
- [ ] Watch a young child draw: are the Stars generous enough?
- [ ] Try Hard: is it fun without any help?

## Notes

**Differences from the mockup, confirmed by the developer on 2026-12-23**
- After the third Picture, the buttons work like in the other games: Next or "All games", plus "Play again". The mockup shows "Draw it again" there too, and one large button that becomes "Play again" after Hard.
- In phone landscape, which the mockup does not show, the Sheet is on the left and the rest on the right, so everything fits. On short phones the Sheet shrinks.
- Drawing needs a finger, pen or mouse. It cannot be done by keyboard or with a screen reader, so this game is an exception to "everything works by keyboard" in ux.md. All its buttons still work both ways.

**From the mockup**
- Background #9A2A74. Sheet #FFFDF8, radius 30 / 44 (phone / wide), up to 620 wide or 76% of the window height. Undo #6B1850, Done in the app's yellow and twice as wide, both at 45% while there is nothing to use them on. Empty Star #6B1850, full Star #FFD23F.
- Middle Line #E3DAE6, 4 thick, dashes 10 and 12. Dotted Guide #A596AD, 7 thick, dashes 0.1 and 16. Guide dots #A596AD, radius 7. Lines 10 thick, round.
- "Draw the other half" and the result are 36 on phones and 4.6% of the width, 40 to 60, on wide windows. Message 19 / 22. Stars 56 / 72, gap 8.
- Butterfly, robot and castle show some Details from the start: body and feelers, antenna, flag.
- A Line gets a new point every 3 units, and is smoothed with curves through the middle of each pair of points.

**Implementation**
- Use React Native's own touch handling, with the finger that started the Line. No gesture library.
- Keep the Lines, the current Picture and the Stars per Picture in the reducer.
- No new packages are needed.

**Completed 2026-12-23.**

Decisions:
- For 400 ms after Done, the buttons that take its place ignore taps, so a double tap on Done does not skip the result.
- A palm resting on the left half does not stop a finger from drawing on the right.
- The body, antenna and flag stay in front of the child's Lines when the Picture is finished; only the other Details fade in.
- Undo and Done are as tall as the app's other large buttons, 76 / 88, not 72 as in the mockup. The focus ring is the app's pink, not white.
- `PrimaryButton` has a new `isDisabled` option. `isUsingKeyboard` was taken out of Word Mix and Make the Number, which still work by keyboard.

Not ticked, because only part could be checked here:
- Back: Stop was tried after two levels. The browser's and Android's Back buttons were not.
- Screen reader: labels, the count and the live message area were checked in the page. No real screen reader was used.

Checked with temporary scripts in Chrome only, on the exported web build, not on Android or iPhone: all nine Pictures drawn at 390 and 1280 wide, every level without scrolling at 320, 375, 390, 568, 700, 768, 844 and 1280 wide, saving and a lower total, a page reload, a failing save, double taps, keyboard use, simulated touch with a second finger and a palm, the Details with and without reduced motion, and offline play. The Game Details of the other four games are pixel-identical to before Task 012.
