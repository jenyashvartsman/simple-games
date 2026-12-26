# Task 027 — Livelier Buttons

## Objective
Buttons change at once when touched or chosen, so they feel stiff. Give every visible button a small, soft reaction: it shrinks slightly while pressed and springs back, lifts slightly under a mouse, and fades between colors when its state changes. The reaction is shared code, so all buttons and new games behave the same. It never delays a tap, and nothing moves when the device asks for reduced motion.

## Context

- [x] Read .factory/docs/app.md — always
- [x] Read .factory/docs/architecture.md — animation library
- [x] Read .factory/docs/frontend.md — file structure and naming
- [x] Read .factory/docs/ux.md — Motion, Touch Targets and Accessibility

## Scope

| Action | File |
|--------|------|
| Create | src/shared/motion/usePressFeedback.ts — pressed and hovered state, and the style with its transition |
| Create | src/shared/components/AppButton.tsx — the base of every visible button |
| Modify | src/shared/theme/theme.ts, .factory/ux/theme.ts, src/shared/motion/useGameMotion.ts — a `press` duration, and the sizes |
| Modify | src/shared/components/: PrimaryButton, PanelButton, PlayAgainButton, RoundIconButton |
| Modify | src/screens/games-directory/: GameCard, GameFeatureCard, GamesDirectoryScreen (About button) |
| Modify | src/screens/game-details/LevelButton.tsx |
| Modify | src/games/finish-the-picture/components/PlayingPanel.tsx — Undo |
| Modify | src/games/word-mix/components/LetterTile.tsx |
| Modify | src/games/make-the-number/components/: NumberTile, SignButton |
| Update | .factory/docs/ux.md — a Button Feedback rule for all buttons, now and in new games |
| Update | .factory/docs/frontend.md — how to build a button with it, and file structure |

| Reaction | Value |
|----------|-------|
| Pressed, buttons and tiles | Scale 0.96 |
| Pressed, game cards | Scale 0.98, because they are large |
| Mouse over, web only | Scale 1.02; cards 1.01 |
| Duration | 120 ms, ease-out |
| Level button color, and Undo and Done becoming ready | 150 ms fade, the existing `pickUp` |

Leave these as they are: `BlockButton`, `NextDotButton`, `PegButton` and the Garden Maze buttons. They are invisible areas over a drawing, which has its own motion.

## Acceptance Criteria

- [x] Every button in Scope reacts to press and release, and to the mouse on the web
- [x] A quick tap still works at once. A tap on the very edge of a button works too: only the drawing shrinks, not the area that can be tapped
- [x] Choosing a level fades its color, and Undo and Done fade when they become ready
- [x] Buttons at rest look the same as before at 320, 390 and 1280 wide, with no change in layout
- [x] Dragging in Word Mix and Make the Number works as before, and no tile stays shrunk after a drag
- [x] With reduced motion on, buttons do not change size and colors change at once
- [x] Keyboard use, focus rings and screen-reader labels work as before
- [x] ux.md and frontend.md require this reaction for every new visible button, and say how to add it and what is exempt
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Empty, Error, Loading and Animation
- Empty, Error, Loading: no change.
- Animation: as in the table above, with the CSS transitions of `react-native-reanimated`, which is already installed.

## Dependencies
- Task 023 — Share Repeated Panel Parts
- Task 025 — Word Mix: Drag Letters
- Task 026 — Make the Number: Drag Numbers and Signs

## Developer Review (optional — do after the AI cycle completes)
- [ ] Tap through one game on a real phone and check that the buttons feel lively, not slow
- [ ] Move the mouse over the game cards and check that the lift is subtle

## Notes
Requested by the developer on 2026-12-25. There is no mockup: this changes how existing buttons react, not how they look at rest.

- Added while building: `AppButton`, so that new buttons get the feedback without repeating it. The four shared buttons, the cards, the level buttons and Undo are built on it. Tiles use `usePressFeedback` directly.
- The developer asked for this to be the rule from now on: see Button Feedback in ux.md and Buttons in frontend.md.
- On the web a press is held for at least 80 ms, because browsers would skip the reaction to a quick tap. The tap itself is not delayed.
- Checked in Chrome only, against a build of the old code at 320×568, 390×844 and 1280×800: the first screens, About, and Game Details and the start of the first level of all 7 games. All buttons have the same place and size. A few labels differ only in how the browser smooths the text.
- The first version let the Back button on About be tapped across the whole row. Fixed with `placeStyle` before the task was finished.
- Not checked: end-of-level screens in the browser, screen readers, and Android and iPhone, beyond that they build.
