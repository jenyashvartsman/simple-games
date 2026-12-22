# Task 002 — App Shell

## Objective
Build everything around the games: the Games Directory, Game Details and About screens, saved progress, and the contract each game follows. Block Swap is registered with its name, text and levels; its art and play screen are placeholders until Tasks 003 and 004.

## Context

- [ ] Read .factory/docs/app.md
- [ ] Read .factory/docs/frontend.md
- [ ] Read .factory/docs/ux.md
- [ ] Read .factory/docs/database.md
- [ ] Check mockups/Init.html (open in a browser)
- [ ] Check mockups/game-1.html (open in a browser)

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
- [ ] Games Directory shows one large card for one game, and a grid for two or more
- [ ] Game Details shows the picture, how to play and levels of any game that follows the contract
- [ ] The last level picked is selected on return, including after a restart
- [ ] Finished levels show a star and the best result
- [ ] About shows the mockup text, the version from the app config, and the email as plain text; with no email set, the line is hidden
- [ ] Back works even when a page was opened directly by address
- [ ] Screens match the mockups at 390 and 1280 wide

### Empty state
- [ ] With no saved progress, level buttons show only their names

### Error state
- [ ] Damaged saved data counts as no progress; if saving fails, the app keeps working; an unknown game goes to the Games Directory

### Loading state
- [ ] The splash screen stays until fonts and progress are ready

### Animation
- [ ] Screens and cards fade in within 200 ms and can be tapped at once; no animation with reduced motion

### Technical
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
- Task 001 — Project Setup and Foundation

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Provide the contact email for About
- [ ] Check on a tablet, or at about 800 wide

## Notes
_Fill in after execution._
