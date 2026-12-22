---
description: Turn this project's factory into a reusable template
---
# Extract a Reusable Template

1. Read `FACTORY-TEMPLATE.md` (the original), `.factory/FACTORY.md`, `CLAUDE.md`, `.factory/logs/factory.log`, all six docs in `.factory/docs/` and every task file, including Notes.
2. Work out what this project taught: steps that were missing, questions that did not fit, blocked tasks, and rules that had to change.
3. Produce a new template with the same phases, improved by those lessons. Remove everything specific to this app. Add each lesson as a process note in the appendix.
4. Before writing, note that `FACTORY-TEMPLATE.md` already exists. Ask whether to replace it or save as `FACTORY-TEMPLATE-v3.md`.

Known differences to carry over:
- Skills live only in `.claude/commands/`, with no second copy in `.factory/skills/`.
- `status.md` lives in `.factory/`, not the project root.
- React Native projects need `theme.ts`, not `theme.css`.
- Apps with no backend need a short path through Phases 5 and 6.
- Loading, error and empty criteria must fit apps that make no network requests.
