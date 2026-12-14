# The Jungla's learnings (live skill)

One dated entry per learning, newest at the end: what turned out false, the trap that cost time, the question you could not route. Confirmed twice -> move it into the file it belongs to and mark it `promoted`. Never rewrite an owner decision here; propose it via `bot:Aurora`.

Format: `## AAAA-MM-DD · <title>` then what happened, the evidence, and what to do next time.

## 2026-12-14 · Initial UPEX Dojo (OB) setup facts

- **QA Assignee custom field on `upexguild1.atlassian.net` (`OB`)**: `.agents/jira-fields.json` maps `qa_assignee` to `customfield_10054` (whereas `customfield_10117` is `STEPS`). `scripts/bridge.sh announce ... auto` resolves `.qa_assignee.id` from `.agents/jira-fields.json` dynamically so it never breaks across Jira instances.
- **Branch policy**: `staging` is the active default and Vercel deployment branch (`dojo.upexgalaxy.com`). `main` is obsolete and read-only; never target PRs or pushes to `main`.
- **Database**: UPEX Dojo runs on Neon PostgreSQL (`DATABASE_URL` in `.env`) with Drizzle ORM (`db/schema.ts`, `db/migrations/`), not Supabase (`JUNGLA_SUPABASE_REF` is intentionally empty in `jungla.conf`).
- **Execution model**: El Jungla de UPEX Dojo and its delegated workers run on OpenCode free/cheap agents in isolated worktrees off `origin/staging` to conserve frontier tokens.
- **Fresh worktrees**: a fresh worktree lacks `.claude/skills` (gitignored) and `.env`; provision it with `.env`, `bun install`, and `bun run agents:compat` before launching a worker.
