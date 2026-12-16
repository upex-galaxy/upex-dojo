# The Jungla's learnings (live skill)

One dated entry per learning, newest at the end: what turned out false, the trap that cost time, the question you could not route. Confirmed twice -> move it into the file it belongs to and mark it `promoted`. Never rewrite an owner decision here; propose it via `bot:Aurora`.

Format: `## AAAA-MM-DD · <title>` then what happened, the evidence, and what to do next time.

## 2026-12-14 · Initial UPEX Obi Wan (OB) setup facts

- **QA Assignee custom field on `upexguild1.atlassian.net` (`OB`)**: `.agents/jira-fields.json` maps `qa_assignee` to `customfield_10054` (whereas `customfield_10117` is `STEPS`). `scripts/bridge.sh announce ... auto` resolves `.qa_assignee.id` from `.agents/jira-fields.json` dynamically so it never breaks across Jira instances.
- **Branch policy**: `staging` is the active default and Vercel deployment branch (`obiwan.upexgalaxy.com`). `main` is obsolete and read-only; never target PRs or pushes to `main`.
- **Database**: UPEX Obi Wan runs on Neon PostgreSQL (`DATABASE_URL` in `.env`) with Drizzle ORM (`db/schema.ts`, `db/migrations/`), not Supabase (`JUNGLA_SUPABASE_REF` is intentionally empty in `jungla.conf`).
- **Execution model**: El Jungla de UPEX Obi Wan and its delegated workers run on OpenCode free/cheap agents in isolated worktrees off `origin/staging` to conserve frontier tokens.
- **Fresh worktrees**: a fresh worktree lacks `.claude/skills` (gitignored) and `.env`; provision it with `.env`, `bun install`, and `bun run agents:compat` before launching a worker.

## 2026-12-15 · UPEX Obi Wan DB client, availability stamp, and PR review reality

- **DB client**: the UPEX Obi Wan database is Neon over HTTP with `@neondatabase/serverless` (`neon()` in
  `db/index.ts`), not the `postgres` package. A read-only audit runs as
  `bun -e 'import { neon } from "@neondatabase/serverless"; const sql = neon(process.env.DATABASE_URL!)'`
  and `select 1` plus `information_schema.tables` is the Phase 0 step 5 connectivity check.
- **Availability stamp**: macOS `date +%FT%T%:z` emits a malformed value (`2026-12-15T06:01:44:z`).
  Write `availability` with `date -u +%FT%TZ`.
- **PR review is not the real gate here**: `git_strategy.policy` asks `require_pr_reviews: 1`, but on
  2026-12-15 `gh pr merge --squash --auto` merged PR #6 with no review once checks were green. So the
  policy text and the host behaviour disagree: read the PR back (`gh pr view <n> --json state`) instead
  of trusting either, and never assume a merged PR still carries a commit you pushed after it.

## 2026-12-16 · A red `edd/evidence` is a stop, not noise

- The EDD judge had been crashing before judging (`Cannot find package`), so `edd/evidence` was red on every PR, and
  PRs still merged: the host requires no check. The 2026-12-15 note "merged with no review once checks were green"
  was wrong about "green".
- Before any merge run `bun run git:policy verify --merge staging` and obey exit 1. Never `gh pr merge --auto` here
  while nothing on the host requires a check.
- The judge installs with `--production`: whatever `scripts/edd.ts` imports belongs in `dependencies`.

## 2026-12-16 · After a merge, read the Vercel deployment: PRs get no build check

- PRs here get no Vercel preview, so the first build of a change is the production one. After every merge read the
  deployment status of the merge SHA.
- A production build failed while a `vercel deploy --force` preview of the same commit passed: the restored build
  cache plus a very old `postcss` at the lockfile root. The preview without cache separates cache faults from code
  faults without touching production.
- `acli` can print "unknown error" on a Jira transition that did apply: read the status back.
- A Backlog story reaches `Ready For Dev` only through `Shift-Left QA`.
