---
description: Log a finished task and advance the status dashboard
---
# Log Progress

Use only after a task's type check, build and lint have passed, or to record a skipped or blocked task.

1. Append one line to `.factory/logs/factory.log`. Never edit existing lines.
   - `[YYYY-MM-DD] TASK-NNN | STATUS: done | <summary>`
   - `[YYYY-MM-DD] TASK-NNN | STATUS: skipped | <reason>`
   - `[YYYY-MM-DD] TASK-NNN | STATUS: blocked | <blocker>`
2. Update `.factory/status.md`:
   - **Done:** move the task's row from Pending to Completed with today's date. Set Current Task to the next pending task, and Factory Phase to that task's phase.
   - **Skipped:** remove the row from Pending and name the task in Last Note. Check whether other tasks depend on it.
   - **Blocked:** keep the row in Pending and describe the problem under Blockers.
   - Rewrite Last Note in one or two sentences.
3. If no tasks are pending, set the Current Phase to `EXTRACT`.
