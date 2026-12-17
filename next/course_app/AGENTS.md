# AGENTS.md – Course catalog with bookmarks

## Rules
- Use English identifiers in code and German texts in the user interface.
- Organise code by feature: `catalog` and `bookmarks`.
- Work only on the development step named in the task.
- Log every development task with its original wording in `ai/prompts/`, relative to the project folder containing `package.json`.
- Use one Markdown file per step, named `NN-short-english-title.md`, for example `04-bookmark-service.md`.
- Append follow-up prompts to the same file in chronological order. Note which checks were run and with what result.
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
