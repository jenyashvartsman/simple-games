# Task 002 — App Shell

## Objective
Build everything around the games: the Games Directory, Game Details and About screens, saved progress, and the contract each game follows. Block Swap is registered with its name, text and levels; its art and play screen are placeholders until Tasks 003 and 004.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md
- [x] Check mockups/app-shell.html (open in a browser)
- [x] Check mockups/block-swap.html (open in a browser)

## Scope

| Action | File |
|--------|------|
| Create | src/games/game.types.ts, src/games/gamesDirectory.ts |
| Create | src/games/block-swap/ — blockSwapGame, blockSwapText, blockSwapLevels |
| Create | src/shared/saved-progress/ |
| Create | src/screens/games-directory/, src/screens/game-details/, src/screens/about/ |
| Modify | src/app/ — connect routes to screens |
| Update | README.md — features, and "Adding a game" |

Packages: @react-native-async-storage/async-storage. Installing them needs developer approval.

## Acceptance Criteria

### Functional (happy path)
- [x] Games Directory shows one large card for one game, and a grid for two or more
- [x] Game Details shows the picture, how to play and levels of any game that follows the contract
- [x] The last level picked is selected on return, including after a restart
- [x] Finished levels show a star and the best result
- [x] About shows the mockup text, the version from the app config, and the email as plain text; with no email set, the line is hidden
- [x] Back works even when a page was opened directly by address
- [x] Screens match the mockups at 390 and 1280 wide

### Empty state
- [x] With no saved progress, level buttons show only their names

### Error state
- [x] Damaged saved data counts as no progress; if saving fails, the app keeps working; an unknown game goes to the Games Directory

### Loading state
- [ ] The splash screen stays until fonts and progress are ready

### Animation
- [x] Screens and cards fade in within 200 ms and can be tapped at once; no animation with reduced motion

### Technical
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 001 — Project Setup and Foundation

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Provide the contact email for About
- [ ] Check on a tablet, or at about 800 wide

## Notes
**Completed 2026-12-22.**

Decisions:
- The contact email is `about.contactEmail` in `src/shared/text/appText.ts`. It is empty, so the line is hidden. It was first tried in `app.json`, but the value did not appear even after a restart, probably because of Metro's cache. The version comes from `app.json`, so run `npx expo export --clear` after changing it.
- The selected level is read from saved progress instead of local state, so it is right after Next. `frontend.md` was updated.
- The Game contract gained `isPictureDark`, for the status bar.
- Added `FadeIn.tsx` and `useFluidSize.ts`, which were not in the frontend.md tree.
- `PlaceholderScreen.tsx` was deleted, as Task 001 asked.

For later tasks:
- Task 003: replace the placeholders in `BlockSwapPicture` and `BlockSwapHowToPlay`, and the pale box in `AboutScreen` with `AboutPicture`. `Picture` must fill its space, including the background.
- Task 004: replace `BlockSwapPlay`. The play route already saves results, opens the next level and handles Stop; this was checked with a temporary play screen.

Checked in Chrome only, at 390 and 1280 wide, with spot checks at 700, 800 and phone landscape. The layouts match the mockups except for the missing art. The grid, a three-level game, stars and failing storage were checked with temporary data, since removed.

Not checked: the splash screen, which only exists on phones (the code keeps it until fonts and progress are ready), Android, iPhone, or a real screen reader.
