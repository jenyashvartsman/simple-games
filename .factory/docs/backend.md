# Backend — Simple Games

**There is no backend.** All game logic and saved progress live on the device. This is a product decision, not a gap: the app promises no sign-up, no tracking and offline play.

| Concern | Decision |
|---|---|
| Folder structure | None |
| Layer architecture | None. Game rules live in `src/games/<game>/logic/`; see frontend.md |
| Validation | Saved progress is checked when it is loaded; see database.md |
| Error handling | On the device; see "Empty, Error and Loading States" in ux.md |
| Database connection | None |
| Simulation / background jobs | None |
| Seeder strategy | None |

## If This Changes
Adding a server would affect the privacy promise, the About screen text and the store privacy forms. Update app.md and get developer approval before adding any network call.

## Open Questions
_None._
