---
description: Add, delete or modify a factory task
argument-hint: add [title] | delete NNN | modify NNN
---
# Manage Tasks

Request: $ARGUMENTS

## add [title]
1. Ask for the objective, relevant docs, files in scope, acceptance criteria, dependencies and place in the queue. Suggest answers from the docs where you can.
2. For a new game, plan 1–3 tasks in total, depending on complexity.
   Create `.factory/tasks/task-NNN.md` from `task-TEMPLATE.md`, using the next free number. Never renumber existing tasks; the queue order is the row order in status.md.
3. Always include type check, build and lint as acceptance criteria. Do not add automated tests. For a screen, add the Empty, Error, Loading and Animation sections, following ux.md.
4. Add the row to Pending Tasks in `.factory/status.md` at the chosen place.
5. If the task adds something listed as out of scope in app.md, point that out and ask before continuing.

## delete NNN
1. Refuse if the task is completed.
2. Show the task, and any other tasks that depend on it. Ask for confirmation.
3. Delete the file and remove its row from Pending Tasks.

## modify NNN
1. Show the current content and ask which sections to change.
2. Change only those sections.
3. If the title changed, update status.md.
