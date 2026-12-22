---
description: Execute several factory tasks in order, by range or list
argument-hint: 001-003 | 002 004 007
---
# Execute Several Tasks

Tasks to run: $ARGUMENTS

Accepts a range (`001-003`) or a list (`002 004 007`). If none were given, ask which.

1. Read each task file in the given order. List every package the batch installs and ask for approval once.
2. Before each task, check that its dependencies are in the Completed table of `.factory/status.md`. If one is not, stop and report the gap. Do not skip ahead.
3. For each task, read the docs in its Context section, then run the full cycle:
   - write the code
   - `npx tsc --noEmit`
   - `npx expo export`
   - `npx expo lint`
   - run the app and tick the verified acceptance criteria and fill in Notes
   - follow `.claude/commands/factory-log-progress.md`
4. If the type check, build or lint still fail after 3 fix attempts, stop the whole batch and report the failure.
5. After each task, print: "Task NNN complete. See Developer Review checklist in task-NNN.md. Continue to task MMM? (yes/stop)" and wait.
6. When the batch ends or stops early, print a table: task, title, result, notes.
