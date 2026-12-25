# Task 016 — Connect the Dots: Play

## Objective
Make Connect the Dots fully playable at all three levels: joining Dots by tapping or drawing, the glow and Hint, the message for a wrong Dot, the found picture, doing it again, moving through 3 Hidden Pictures, saving the finished level, and going to the next level.

## Context

- [x] Read .factory/docs/app.md — Connect the Dots rules, added in Task 015
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md
- [x] Check mockups/connect-the-dots.html (open in a browser)

## Scope

| Action | File |
|--------|------|
| Create | src/games/connect-the-dots/state/ — connectTheDotsReducer, useConnectTheDotsSession |
| Create | src/games/connect-the-dots/components/ — Sheet, NumberedDots, JoinedLine, Glow, NextDotButton, FoundPicture, PlayingPanel, FoundPanel, useConnectTheDotsLayout |
| Modify | src/games/connect-the-dots/components/ConnectTheDotsPlay.tsx — replaces the temporary screen |
| Modify | src/shared/theme/theme.ts, .factory/ux/theme.ts and src/shared/motion/useGameMotion.ts — duration of the glow |
| Update | .factory/docs/ux.md and frontend.md — if details change while building |
| Update | README.md |

## Acceptance Criteria

### Functional (happy path)
- [x] Tapping the Dots in order joins them with straight lines in the color of the Hidden Picture, with a mouse and with touch
- [x] Drawing through the Dots joins them too, also with a quick finger, and the line follows the finger from the last Dot. Lifting the finger keeps the Dots joined so far
- [x] Drawing never scrolls the page, and a second finger or a palm does not disturb the line
- [x] The title says "Start at 1", then "Find number 2" and so on
- [x] Tapping a later Dot says "That was 7. Look for 5." and turns that Number red until the right Dot is joined
- [x] The Next Dot glows at Easy. At Medium and Hard, Hint makes it glow until it is joined; Easy has no Hint button
- [x] Joining the last Dot shows the whole picture in color with "It's a duck!". The name is nowhere on the screen before that
- [x] "Next picture" opens the next one; "Do it again" starts the same one over
- [x] The top bar shows the level name in the center and the count on the right, such as "1/3"
- [x] After the third Hidden Picture the large button is "Next: Medium", or "All games" after Hard, with a smaller "Play again" button
- [x] The level is saved once, only after the third Hidden Picture. Its level button then shows a star, also after closing and reopening the app
- [x] "Next: Medium" opens the next level and saves it as the last level; "Play again" starts the same level with new Hidden Pictures
- [x] A tap that joins the last Dot, or a quick double tap on Next, skips nothing
- [ ] Stop and the device Back button return to Game Details, even after several levels
- [x] The Sheet, texts and buttons all fit without scrolling, while playing and when found: at 320×568, 390×844, phone landscape and 1280×800
- [x] All nine Hidden Pictures match the mockup, as Dots and found, at 390 and 1280 wide
- [x] On the web, the whole game can be played by keyboard with a visible focus ring, and focus is not lost when the picture is found
- [ ] With a screen reader, the Next Dot is a button such as "Dot 5 of 20", the count reads "Picture 1 of 3", and the found picture is announced

### Empty state
- [x] With nothing joined, the title says "Start at 1"

### Error state
- [x] An unknown level goes to the Games Directory; if saving fails, the child still sees the found picture

### Loading state
- [x] Not applicable: Hidden Pictures appear at once

### Animation
- [x] The glow grows and shrinks gently, 1100 ms each way; it stays still with reduced motion
- [x] The found picture appears in 350 ms, growing slightly; at once with reduced motion. It never delays a tap. No confetti, no sound

### Technical
- [x] Works offline in the web build (`npm run build:web`)
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 015 — Connect the Dots: Art and Rules

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Join Dots on a real phone, by tapping and by drawing: are the right ones joined?
- [ ] Try Hard on your smallest phone: are the Numbers big enough to read?
- [ ] Watch a young child play Easy: is the glow enough help?

## Notes

**Differences from the mockup, confirmed by the developer on 2026-12-24**
- After the third Hidden Picture, the buttons work like in the other games: Next or "All games", plus "Play again". The mockup has "Do it again" there too, and one large button that becomes "Play again" after Hard.
- The game can be played by keyboard and with a screen reader, through one button on the Next Dot. The mockup needs a finger or mouse.
- In phone landscape, which the mockup does not show, the Sheet is on the left and the rest on the right. On short screens the Sheet and its Numbers shrink.

**From the mockup**
- Background #0B7A75. Sheet #FFFDF8, radius 30 / 44 (phone / wide), up to 620 wide or 76% of the window height. Hint #064B48, 56 tall, radius 24.
- Dots are 3% of the Sheet's width, in ink; joined ones and the line, 7 thick, have the picture's color. Numbers are Nunito 800, 4% of the width, in ink; joined #8D7F95, wrong #C4233B. The glow is #FFD23F, 9% of the width, from 75% to 115%.
- "Start at 1" and the result are 36 on phones and 4.6% of the width, 40 to 60, on wide windows. Message 17 / 22: "Tap the dots in order, or draw through them."

**Implementation**
- Use React Native's own touch handling, with the finger that started the line, as in Finish the Picture. No gesture library.
- Keep the Hidden Pictures, the current one, how many Dots are joined, the wrong Dot and the Hint in the reducer. Found is computed.
- No new packages are needed.

**Completed 2026-12-24.**

Decisions:
- A palm resting between the Dots does not stop a finger from joining them: a touch that starts on a Dot takes over from one that does not.
- The button on the Next Dot is for the keyboard and screen readers only. Touches and clicks go through it to the Sheet. Its focus ring is small, so the Number stays readable.
- On some wide windows a long result, such as "It’s an ice cream!", takes two lines. It still fits.
- The Numbers are 14 px high at 390 wide, 11.5 at 320×568 and 9 on a 568×320 landscape phone, below the 15 px used for other text. They are part of the Sheet, which shrinks to fit.

Not ticked, because only part could be checked here:
- Back: Stop, and the browser's Back button after two levels, were tried. Android's Back button was not.
- Screen reader: labels, the count and the live message area were checked in the page. No real screen reader was used.

Checked with temporary scripts in Chrome only, on the exported web build, not on Android or iPhone: all nine Hidden Pictures at eight window sizes from 320×568 to 1280×800, tapping, drawing, wrong Dots, Hints, saving, a failing save, double taps, keyboard, simulated touch with a palm and a second finger, the glow and reveal with and without reduced motion, and offline play. The found pictures match the mockup's own drawings.
