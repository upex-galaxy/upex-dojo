# Delegating to OpenCode workers

Heavy implementation work for UPEX Obi Wan (`OB`) runs on **OpenCode** (free/cheap agent) in an isolated git worktree born from `origin/staging`, to conserve frontier model tokens while keeping the main checkout clean for the owner.

## Before the first dispatch of the day

1. Verify `orca status` is reachable and `opencode` is available on the host.
2. Verify `git fetch -q origin` succeeds and `origin/staging` is current.
3. Confirm no other heavy worker is running in `state.json` `active_runs` (one heavy worker at a time).

## Dispatch

1. Create a brief folder outside git: `$JUNGLA_STATE_DIR/runs/<AAAA-MM-DD>-<slug>/brief.md`.
2. Write the 7-component briefing (`AGENTS.md` §3): goal, context docs (`.agents/project.yaml`, `.agents/instructions/agent-project.md`, ticket details), Project Standards, skills to load (`/sprint-development <KEY>` or `/autonomous-delivery`), exact steps, report format, and Critical Rules (including `data-testid` conventions, Neon/Drizzle multi-tenant `userId` isolation, never pushing to `main`, PR against `staging`).
3. Create a fresh worktree off `origin/staging` (verify the SHA) and provision it before launching the worker:
   - Copy `.env` from `$JUNGLA_REPO/.env` (never print or read secret values).
   - Run `bun install`.
   - Run `bun run agents:compat` (generates gitignored `.claude/skills` alias so pre-push hooks pass).
4. Launch the OpenCode worker via Orca (`--agent opencode`), passing the brief in the same operation, and register `{run_id, task_id, key, gank, worktree, started}` in `state.json` `active_runs`.
5. Keep the Jungla watcher running in the background; check the worker's mailbox at every wake-up.

## What stays with El Jungla

- **Jira operations**: transitions, comments, status read-backs, and `scripts/bridge.sh announce`.
- **Database changes on Neon PostgreSQL**: read-only audits (`DATABASE_URL` in `.env`, Drizzle schema in `db/schema.ts`); schema migrations follow `autonomous_delivery.migrations` in `.agents/project.yaml` (escalate to `bot:Aurora` when set to `confirm`).
- **Independent review and merge**: review the worker's PR against `staging` (verify tests, `bun run typecheck`, `bun run lint`, `bun run repo:gates`, and `data-testid` / multi-tenant isolation rules). For UI changes, verify against the Vercel preview (`obiwan.upexgalaxy.com` preview URL) without ever printing or filling secrets into snapshots.
- **Cleanup**: on `worker_done`, verify git ancestry and PR state, release the worker, remove its worktree in the same turn, drop it from `active_runs`, and log the journal line.
- **Slack and owner requests**: daily close in `#jungla-obiwan` (`scripts/slack.sh`), owner decisions via `bot:Aurora` (`references/owner-requests.md`).

## Guardrails

- **Never push to `main`** (`main` is obsolete and read-only in `upex-obi-wan`).
- **One PR per ticket against `staging`**, named per `git_strategy.branch_prefixes` in `.agents/project.yaml` (`feat/OB-123-slug` or `fix/OB-123-slug`).
- **Never commit secrets or `.env*` files** (Critical Rule #1).
- **One heavy worker at a time**: if another gank arrives while a worker is active, queue it in `state.json` `ganks` by priority.
