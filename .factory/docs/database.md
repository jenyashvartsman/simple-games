# Database — Simple Games

**There is no database.** The app saves a small amount of progress on the device with AsyncStorage. This file defines that format.

## Entity List
- **Saved Progress** — one record per Game
- Each record has the last Level picked and the best Result for each finished Level

Games and Levels are defined in code, not stored.

## Schema Overview

One key per game: `simple-games/progress/<gameId>`

Example, `simple-games/progress/block-swap`:

```json
{
  "version": 1,
  "lastLevelId": "4x4",
  "bestResults": {
    "3x3": 4,
    "4x4": 11
  }
}
```

| Field | Type | Meaning |
|---|---|---|
| `version` | number | Format version, now 1 |
| `lastLevelId` | string or null | Last level picked in Game Details, or reached with Next |
| `bestResults` | object of level id to number | Best result per finished level. The Game decides what the number means and which is better |

## Rules
- Only `savedProgressStorage.ts` reads or writes these keys.
- A missing record means no progress.
- A record that cannot be read or has the wrong shape is treated as no progress.
- Ignore level ids the game no longer has.
- If a write fails, play continues with the progress held in memory.
- Never store anything that identifies a child.

## Migration Strategy
When the format changes, raise `version` and convert older records when they are loaded. No tool is needed. Keep game and level ids stable, because saved progress depends on them.

## Delete Strategy
v1 has no reset button. Progress is removed by uninstalling the app or clearing the browser's site data. Browsers may also clear it on their own, for example if the site is not visited for a while.

## Audit Trail
None.

## Primary Keys
The game id, such as `block-swap`.

## JSON Columns
Each record is stored as one JSON string.

## Open Questions
_None._
