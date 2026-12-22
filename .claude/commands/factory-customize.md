---
description: Change the factory itself - docs, rules, AI autonomy or skills
argument-hint: doc | rule | autonomy | skill
---
# Customize the Factory

Request: $ARGUMENTS

First read File Organization in `.factory/FACTORY.md`. Follow its naming and placement rules. Show the planned changes and get confirmation before writing.

- **doc** — add, update or remove a doc in `.factory/docs/`. Then update:
  - Active Docs in `CLAUDE.md`
  - the Context checklist in `.factory/tasks/task-TEMPLATE.md`
  - the Directory Tree in `.factory/FACTORY.md`
- **rule** — change the loop limit, naming rule or execution cycle. Keep `CLAUDE.md`, `.factory/FACTORY.md` and the affected skills in step.
- **autonomy** — change what the AI may run without asking, in the AI Autonomy section of `CLAUDE.md`.
- **skill** — add or update a skill. Write it to `.claude/commands/factory-<name>.md`. Update the Directory Tree in `.factory/FACTORY.md`.

If a command changes in `.factory/docs/architecture.md`, search the skills and `CLAUDE.md` for the old one and update them too.
