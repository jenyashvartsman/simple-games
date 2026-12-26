# Task 038 — Space Fighter: Play

## Objective
Make Space Fighter fully playable at all three levels, with the Sky drawn on the shared canvas: sliding the Ship, starting the Wave, Zaps, Dives, Goo, Bumps, Stars, the Big Alien, Start over, the cleared Wave, saving the finished level, and going to the next Wave and level.

## Context

- [x] Read .factory/docs/app.md — Space Fighter rules, added in Task 037
- [x] Read .factory/docs/architecture.md — Canvas, offline and privacy
- [x] Read .factory/docs/frontend.md — Canvas, Buttons and Domain Boundaries
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md
- [x] Check mockups/space-fighter.html (open in a browser)

### Shared code
- The Brush can only paint boxes, circles and curves. It gets paths, see-through colors and turning, in both canvases, so that the Aliens look as in the mockup.
- Games must not import each other, so steering by finger, mouse and arrow keys moves from Brick Breaker to `src/shared/steering/`. Brick Breaker must play exactly as before.

## Scope

| Action | File |
|--------|------|
| Create | src/games/space-fighter/state/ — spaceFighterReducer, useSpaceFighterSession |
| Create | src/games/space-fighter/components/ — Sky, paintSky, ClearedPanel, useSpaceFighterLayout |
| Modify | src/games/space-fighter/components/SpaceFighterPlay.tsx — replaces the temporary screen |
| Modify | src/shared/canvas/ — brush.types.ts, GameCanvas.tsx, GameCanvas.web.tsx |
| Move | src/games/brick-breaker/components/useSteering.ts and usePaddleKeys.ts → src/shared/steering/useSteering.ts and useSlideKeys.ts |
| Modify | src/games/brick-breaker/components/Board.tsx — uses the shared steering |
| Update | .factory/docs/architecture.md, frontend.md, ux.md, README.md |

## Acceptance Criteria

### Functional (happy path)
- [x] A finger anywhere on the Sky drags the Ship as far as it moves, and letting go after a drag starts the Wave. A tap does nothing
- [x] The Ship follows the mouse without a button pressed, and a click starts the Wave. The Ship never leaves the Sky
- [x] The Ship zaps by itself. Aliens burst, Helmets break at the first hit, and the count goes down: "16 aliens to go", "1 alien to go", "All done!"
- [x] The Big Alien has a yellow bar that gets shorter with each hit
- [x] At Medium and Hard, Aliens dive and drop Goo. At Easy only the Big Alien drops Goo
- [x] A Bump makes the Ship dizzy, and it zaps again soon after. Nothing is lost
- [x] A caught Star gives three Zaps at a time and a yellow ring around the Ship, for 6 seconds
- [x] Before the start, the message fits the Wave and the way of steering, as listed in the Notes
- [x] Start over and Do it again bring back all Aliens of the same Wave. Play again and opening the level pick new Waves
- [x] A cleared Wave shows a large Ship, "You did it!" and "Nothing bumped your ship!", "Your ship got bumped once." or "Your ship got bumped 3 times."
- [x] The buttons are then "Next wave" and "Do it again". After the third Wave they are "Next: Medium", or "All games" after Hard, and "Play again"
- [x] The top bar shows Stop, "Easy 1/3" with the Aliens left below it, and Start over
- [x] The level is saved once, after its third Wave. Its button then shows a star, also after closing and reopening the app
- [x] A finger still on the Sky when the Wave is cleared presses no button by accident
- [ ] Stop and the device Back button return to Game Details, and nothing keeps running
- [x] A second finger does not disturb the first. Playing never scrolls the page
- [ ] When the app is in the background or the tab is hidden, everything stands still, and does not jump when the child returns
- [x] When the window turns, the Wave keeps its Aliens and everything stays on the Sky
- [x] Everything fits without scrolling, while playing and when cleared: at 320×568, 390×844, 568×320, 700×800 and 1280×800
- [x] The nine Waves of the mockup, a Dive with Goo and the cleared Wave match the mockup at 390 and 1280 wide

### Brick Breaker
- [x] Mouse, touch and keyboard steering work as before, and its Bricks look the same

### Canvas
- [ ] The Sky is sharp on screens with a high pixel density
- [x] At Hard, with all Aliens, drawing a frame takes well under 16 ms, and React does not render on every frame
- [x] The web version does not contain Skia

### Accessibility
- [x] By keyboard: Left and Right slide the Ship for as long as they are held, and Space or Up starts the Wave. Focus is visible, and goes to the cleared Wave, just before the Next button
- [ ] The count, the messages and the result are available to screen readers

### Empty state
- [x] At the start the Ship is in the middle, with every Alien in place

### Error state
- [x] An unknown level goes to the Games Directory; if saving fails, the child still sees the result

### Loading state
- [x] Not applicable: the Sky appears at once

### Animation
- [x] A cleared Wave appears in 350 ms. With reduced motion it is instant, the stars in the background stand still, and the Ship neither tilts, wobbles nor blinks. The Aliens still move, because it is the game

### Technical
- [x] Works offline in the web build (`npm run build:web`)
- [x] Type check passes
- [x] Build succeeds, for Android and iPhone too
- [x] Lint passes

## Dependencies
- Task 037 — Space Fighter: Art and Rules

## Developer Review (optional — do after the AI cycle completes)
- [ ] Play it on a real Android phone and iPhone: are the Aliens drawn correctly, and does everything move smoothly? The canvas there is a different one from the web
- [ ] Watch a young child play Easy: is it clear how to start, and that the Ship zaps by itself?
- [ ] Play Hard to the end: is it fun, or too much?
- [ ] Play one Brick Breaker Board on a phone, because its steering code moved

## Notes

**From the mockup**
- Background #2B3FA6, Sky and Start over #0B1240, Sky corners 26. Small stars drift down slowly, and a dim ringed planet is in the bottom right corner, 30% of the height, or 46% on wide windows.
- Zaps #FFD23F, 3% / 4.62% of the height long. Goo 2.75% / 3.85%, Star 6% / 8.46%, ring of Star Power 14.72% / 20.27%.
- Bar of the Big Alien: #FFD23F on #2B3FA6, 34% of the width, at most 280, 10 high.
- An Alien that is hit but not gone shrinks to 90% for 0.12 seconds. A burst takes about 0.4 seconds.
- Message at 65% / 64% of the height, 19 / 24 high. It is on the Sky only before the start.
- Cleared: Ship 210 high, or 230 and at most 30% of the height; title 44 / 60; text 19 / 22; large button 72 high and at most 340 wide.

| Message | Touch (ours) | Mouse (mockup) |
|---|---|---|
| Plain Wave | "Drag to fly. Let go to start." | "Slide to fly. Tap to start." |
| Wave with Helmets | "Helmets take two hits! Drag, then let go." | "Helmets take two hits! Tap to start." |
| Wave with a Big Alien | "Here comes the big one! Drag, then let go." | "Here comes the big one! Tap to start." |

**Differences from the mockup, confirmed by the developer on 2026-12-25**
- After the third Wave the smaller button is "Play again", and after Hard the large one is "All games", as in the other games. The mockup has "Do it again" there, and "Play again" after Hard.
- An arrow key moves the Ship smoothly while it is held. In the mockup it jumps by 12.
- Start over goes once the Wave is cleared, as in Brick Breaker. The mockup keeps it.
- Spaces and round buttons follow the shared Game Layout.
- **Playing needs sight**, as in Brick Breaker. ux.md will list it as an exception to the accessibility rules.

**Implementation**
- As in Brick Breaker, everything that moves is in a ref, and the reducer holds only what the screen shows.
- No new packages are needed.

**Completed 2026-12-25.**

Decisions:
- One canvas is enough, because almost everything in the Sky moves.
- The Brush also got `Stamp`: a drawing that Skia records once and then paints with a single call. Up to 96 Aliens with about ten shapes each would otherwise be about a thousand calls per frame on a phone. In the browser a Stamp is painted shape by shape, which is fast enough.
- With the processor slowed down 4 times, a frame at Hard on a wide window took 4.8 ms on average and 10.7 ms at most.
- The web version grew by about 23 KB, with Task 037, and contains no Skia.
- Steering moved to `src/shared/steering/`. The same script of taps, drags, keys and clicks gave the same answers for Brick Breaker before and after, and its screens look the same.

Not ticked, because only part could be checked here:
- Back: Stop, and that nothing runs afterwards, were tried. Android's Back button was not.
- Background: a pause of 1.5 seconds in the browser made no jump. A phone in the background was not tried.
- Canvas: in the browser it is right and sharp. For Android and iPhone only the type check and the bundles were checked, so **nobody has seen the new paths and Stamps in the Skia canvas yet**.
- Screen reader: labels and the live area were checked in the page. No real screen reader was used.

Checked with temporary scripts in Chrome only, on the exported web build: Easy, Medium and Hard played to the end at 390 wide, and Medium and Hard at 1280, by a simulated player at high speed; six window sizes from 320×568 to 1280×800, turning, simulated touch with a second finger and an interrupted touch, mouse, keyboard, reduced motion, saving, a failing save, and offline play. Lifting the second finger before the first could not be simulated.
