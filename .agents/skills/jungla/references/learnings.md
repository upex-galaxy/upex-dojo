# The Jungla's learnings (live skill)

One dated entry per learning, newest at the end: what turned out false, the trap that cost time, the question you could not route. Confirmed twice -> move it into the file it belongs to and mark it `promoted`. Never rewrite an owner decision here; propose it via `bot:Aurora`.

Format: `## AAAA-MM-DD · <title>` then what happened, the evidence, and what to do next time.

## 2026-12-14 · Initial UPEX Dojo (OB) setup facts

- **QA Assignee custom field on `upexguild1.atlassian.net` (`OB`)**: `.agents/jira-fields.json` maps `qa_assignee` to `customfield_10054` (whereas `customfield_10117` is `STEPS`). `scripts/bridge.sh announce ... auto` resolves `.qa_assignee.id` from `.agents/jira-fields.json` dynamically so it never breaks across Jira instances.
- **Branch policy**: `staging` is the active default and Vercel deployment branch (`dojo.upexgalaxy.com`). `main` is obsolete and read-only; never target PRs or pushes to `main`.
- **Database**: UPEX Dojo runs on Neon PostgreSQL (`DATABASE_URL` in `.env`) with Drizzle ORM (`db/schema.ts`, `db/migrations/`), not Supabase (`JUNGLA_SUPABASE_REF` is intentionally empty in `jungla.conf`).
- **Execution model**: El Jungla de UPEX Dojo and its delegated workers run on OpenCode free/cheap agents in isolated worktrees off `origin/staging` to conserve frontier tokens.
- **Fresh worktrees**: a fresh worktree lacks `.claude/skills` (gitignored) and `.env`; provision it with `.env`, `bun install`, and `bun run agents:compat` before launching a worker.

## 2026-12-14 · First light-run traps (Phase 0 audit, git key-grep, owner items)

- **A missing `DATABASE_URL` is invisible to a shell check.** `.env` has no `DATABASE_URL` line and the
  variable is not in the process env, so `[ -n "$DATABASE_URL" ]` and a `bun -e 'select 1'` both fail.
  `bun run vars:env:check` is a manifest-parity report, not a presence report: it lists `DATABASE_URL`
  under "local-only / day-zero" and exits 0 either way. The honest check is the app's own client
  (`db/index.ts` throws "DATABASE_URL environment variable is not set"). When it is unset, the DB audit
  and DB cleanup duties are blocked, not the day: Jira alone decides whether you can gank.
- **`git log --grep <KEY>` under-reports on OB.** On the first audit only one key of thirty matched any
  commit, because the app predates the story keys the students test. Do not read that as "no code":
  read it as "no keyed commit". G3's code gate needs the feature confirmed on staging, and a defect whose
  fix predates its key will look open forever to grep. Check the PR list and the app before holding a
  story as `qa-approved-no-code`.
- **Aurora can end her turn without answering.** A `bot:Aurora` question came back as "Aurora ended its
  turn without answering your question". The Orca item card still reached the owner (status `Needs you`),
  so the request is with the human, not lost. Record the item number in `ganks`, do not execute, and do
  not re-send the same question: check `orca bot item list --bot Aurora` first, as `owner-requests.md` says.
- **`acli jira workitem search --fields` takes a narrow allowlist.** `updated` and `parent` are rejected
  with "fields ... are not allowed"; `key,issuetype,status,summary,assignee` works. `updated` is what G4
  needs, so read it from the JQL (`updated <= -7d`) rather than the field list.
- **No `timeout` on this macOS shell** (`zsh: command not found: timeout`). Use the harness's own
  command timeout, or drop it; a wrapper that assumes GNU `timeout` fails before the script runs.
- **The launcher can start a run minutes before the soft close.** The day then is startup audit, handoff
  and close, with nothing taken. That is a correct short day (S1 A), not a crash and not a reason to
  start a worker you cannot finish; the queue waits in `ganks` for the next start.
