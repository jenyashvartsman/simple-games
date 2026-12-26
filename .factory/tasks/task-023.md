# Task 023 — Share Repeated Panel Parts

## Objective
Move the parts that games have copied from each other into `src/shared/components/`, so that they are changed in one place. Nothing may look or behave differently. Share small parts, not whole panels: the panels have the same names, but differ in content and layout.

## Context

- [x] Read .factory/docs/app.md — always
- [x] Read .factory/docs/frontend.md — Domain Boundaries, file structure and naming
- [x] Read .factory/docs/ux.md — buttons, focus and touch sizes

## Scope

| Action | File |
|--------|------|
| Create | src/shared/components/HowToPlayText.tsx |
| Create | src/shared/components/PlayAgainButton.tsx |
| Create | src/shared/components/PanelButton.tsx |
| Modify | The files below, in each game that has the part |
| Update | .factory/docs/frontend.md — file structure |

| Shared part | What is repeated | Where |
|-------------|------------------|-------|
| `HowToPlayText` | The whole component, apart from its text | `<Game>HowToPlay.tsx` in every game except Block Swap |
| `PlayAgainButton` | The text-only button, 48 high | `SolvedPanel`, `FoundPanel`, `FinishedPanel` and `MovedPanel`, in all 7 games |
| `PanelButton` | The small filled button for Hint or Start over. The background color and side padding differ | `PlayingPanel.tsx` in every game except Finish the Picture |

Shared parts receive their text and color as props. They must not import a game or `game.types.ts`.

Leave these as they are:

| Code | Why |
|------|-----|
| `giveHint.ts` (Make the Number, Word Mix) | Only the name is the same; the rules are different |
| `Sheet.tsx` (Connect the Dots, Finish the Picture) | Finger tracking is alike, but each game treats a resting palm differently |
| Whole `PlayingPanel` and end panels | Different content, sizes and layout; one shared panel would need many options |
| `use<Game>Layout.ts` | Much is alike, especially in Connect the Dots and Finish the Picture, but the sizes are tuned per game. Reconsider when a new game needs the same layout |
| `NumberTile.tsx`, `LetterTile.tsx` | Alike in two games only. Reconsider when a third game needs tiles |

## Acceptance Criteria

- [x] The three shared parts exist, and no game keeps its own copy of them
- [x] Every changed screen looks the same as before at 320, 390 and 1280 wide: Game Details, playing, and the end of a level. Compare screenshots from before and after
- [x] Block Swap's Start over button keeps its height of 60
- [x] Buttons keep their screen-reader labels and focus rings, and work with the keyboard
- [x] Hint, Start over and Play again work in every game that has them
- [x] No file in `src/shared` imports from `src/games`
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 022 — Keep Games Separate with Lint. It checks that the shared parts do not depend on a game

## Developer Review (optional — do after the AI cycle completes)
- [ ] Play one level of each game and check that the buttons look and feel the same

## Notes

Requested by the developer on 2026-12-25. The files were compared while planning, and the tables above are the result.

- Hanoi Tower's Play again text is 19, and 18 in the other games. The task did not list this, so `PlayAgainButton` has an optional `textSize` to keep both. Drop it if the sizes are made the same.
- `PanelButton` takes `backgroundColor`, and optional `sidePadding` and `minHeight`. Make the Number uses less padding on short screens, and Block Swap is 60 high.
- `PlayAgainButton` also shows "Do it again" and "Draw it again".
- Checked in Chrome only, by playing one level of every game before and after at 320×568, 390×844 and 1280×800, with the same random boards. All button sizes, places, colors, texts and labels are identical. Screenshots differ only by rendering noise, as two runs of the old code also do.
- Every Hint, Start over and Play again was used by mouse and by keyboard, with its focus ring showing.
