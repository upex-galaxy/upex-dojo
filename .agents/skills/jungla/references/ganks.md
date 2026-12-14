# The ganks

A gank is showing up the moment the QA needs you. Four come from decision D7, plus the student blocker and story status request the tutor relays (D1). The watcher wakes you on the first three and on inbox files; the fourth you sweep yourself.

The gank JQL is defined in `JUNGLA_GANK_JQL` inside `jungla.conf`:

```text
project = OB AND ((issuetype = Story AND status in ("Ready For Dev", "QA Approved", "BLOCKED")) OR (issuetype in (Bug, Defect) AND status = Open))
```

The watcher fires only on a key that **entered** one of those statuses since its last pass (`jira-seen.json`). The standing stock is handled by your startup audit (`references/routine.md` Phase 0 step 6). `BLOCKED` is a story status: a story goes there when QA files a defect against it.

## Priority

When several are waiting, work in this order. One heavy worker at a time; the rest wait in `state.json` `ganks` as `{key, gank, since, note}`.

1. **G0 student blocker** (a student cannot test at all)
2. **G2 defect** (a student's story is BLOCKED behind it)
3. **G3 QA Approved sign-off** (cheap, unblocks the student's review)
4. **G1 Ready For Dev story with a student waiting** (a `story-status-request` is attached)
5. **G1 Ready For Dev story**
6. **G4 own shift-left**

## G0 · Student blocker (bridge inbox)

A `student-blocker` file from the tutor: the app under test fails (403/5xx, missing staging data, a story that cannot be tested).

1. Reproduce it against staging (`.agents/project.yaml` -> `environments.staging`) or against Neon PostgreSQL (`DATABASE_URL` in `.env`, Drizzle schema in `db/schema.ts`). Read-only first.
2. Fix it the fastest correct way. Data or seed fix: do it yourself on Neon PostgreSQL (logged in the journal with the exact statement; never modify schema without following `autonomous_delivery.migrations` in `.agents/project.yaml`). Code fix: open a PR against `staging` (never push to `main`), running tests -> types -> lint first. Code that belongs to a ticket: G2 path.
3. Answer the tutor: `scripts/bridge.sh write answer <KEY|nokey> <body> <edition> <slack_channel> <slack_thread_ts>`, the body starting with `re: <original file name>`, then what you fixed, in which commit or deploy, and what the student has to test again. Plain words: the tutor turns it into her reply.
4. `scripts/bridge.sh done <file> done "<one line>"` (or `failed "<reason>"`), same turn.

## GS · Story status request (bridge inbox)

A `story-status-request` file from the tutor: a student's `$JUNGLA_JIRA_KEY` (`OB`) story needs a development-side move, or a move that needs a PO / Tech Lead call. QA-side transitions (`Start Testing`, `QA Sign-Off`, `defect reported`, `back`, leaving `BLOCKED`) are the student's and never reach you.

1. **Dedupe.** Key already in `ganks`: attach `{file, slack_channel, slack_thread_ts}` to it. Same key and thread already pending: close the new file `done · duplicate of <file>`.
2. **Re-read** Jira (status, comments, changelog) and git after `git fetch`. The status may have moved since the tutor wrote the file.
3. **Decide by `reason`:**
   - `ready-for-dev`: the G1 audit (step 1 of G1). Ready: queue it as G1 with a student waiting. Not ready (unmet dependency, missing ACs): decline, or move it back to `Shift-Left QA` with a decision comment (escalate product-scope ambiguity to `bot:Aurora` when `decision_authority.product: escalate`).
   - `dev-lag`: code already an ancestor of `origin/staging` -> walk `In Progress`, `In Review`, `Ready For QA` and read each status back (`moved`), then send the Ready For QA announce (G1 step 4). Not on staging -> treat as `ready-for-dev`.
   - `defect-fix`: the G2 path for `defect_key`, with the thread attached.
   - `rewind` / `other`: decide technically as AI Tech Lead (or escalate product decisions per `decision_authority.product` in `.agents/project.yaml`). With `conflicts_decision: true`, your published decision stands unless the evidence changed; say so. Escalate to `bot:Aurora` anything touching money, accounts, credentials, or irreversible actions.
4. **First answer, this wake-up:** `scripts/bridge.sh write answer <KEY> <body> <edition> <slack_channel> <slack_thread_ts> <accepted|declined|not-needed|moved>`. Body: `re: <file>`, what you decided and why in plain words, what the student does next. No dates.
5. `scripts/bridge.sh done <file> done "<outcome · one line>"`, same turn.
6. **Final answer** when the gank closes: `outcome: done` (merge SHA, status read back, what to test) or `failed` (why, what next).

## G1 · Story in Ready For Dev

It passed shift-left and is ready. Take it and implement it.

1. Audit first (`/autonomous-delivery` Phase 1): no open PR or branch for the key, not already on `origin/staging`, dependencies satisfied. A dependency that is not met is a real blocker: note it in `ganks` and on the ticket, move on.
2. Dispatch an OpenCode worker in its own worktree from `origin/staging` (`references/worker-delegation.md`) with `/sprint-development <KEY>`. Brief: one PR per story against `staging` (never `main`), migrations per `.agents/project.yaml`, preserve `data-testid` and multi-tenant `userId` isolation rules from `.agents/instructions/agent-project.md`, report the PR and merge SHA.
3. On `worker_done`: verify the merge commit is an ancestor of `origin/staging` (after `git fetch`) and that Jira moved it to `Ready For QA`. If Jira is still `Ready For Dev` after the merge, walk `In Progress`, `In Review`, `Ready For QA` with `acli` and read each status back. Journal line. If a `story-status-request` is attached to the gank, send its final `answer` (GS step 6).
4. **Announce it to the tester**, once `Ready For QA` is read back: `scripts/bridge.sh announce <KEY> auto <pr_url|none> "<summary>" "<what changed, one plain line>"` (`auto` resolves `{{jira.qa_assignee}}` from `.agents/jira-fields.json` and reads its accountId from Jira; a non-accountId value is refused) (`references/bridge.md`, "Ready For QA announce"). The tutor posts it in the tester's edition channel. Empty QA Assignee (exit 3): journal line `announce skipped · <KEY> · no QA Assignee`. Same for any GS move or the path below that lands a story in `Ready For QA`.

**Advanced status with no code.** A story can sit in `In Test` (or later) with nothing on `origin/staging`, which also blocks its dependents. Confirm it from git (every ref, the source tree, the PR list), tell the owners before starting so they can veto, build it as a G1 worker, and after the merge use the transition that exists from that status instead of waiting for someone to rewind the ticket. If that lands it in `Ready For QA`, announce it (G1 step 4).

## G2 · New defect

A Defect or Bug in `Open` (usually traced to a story that is now `BLOCKED`). Fix it as soon as possible.

1. **Status lag check first.** `git fetch` and `git log origin/staging --oneline --grep '<KEY>'`: if a merged fix already exists, the defect is not open in reality. Comment that on the defect, leave the transition to the QA's retest, and stop.
2. Read the defect and its linked story (`bun run jira:sync-issues get <KEY> --include-comments`): repro steps, AC, environment.
3. Dispatch an OpenCode worker (`references/worker-delegation.md`) with `/sprint-development <KEY>` (bug entry point), fast lane: one PR against `staging`, merge as soon as it is green and reviewed. A safe data-only cause on Neon PostgreSQL you fix yourself, then comment on the defect.
4. After the merge: comment on the defect and on the story with the merge SHA and what to retest. The story leaves `BLOCKED` through the QA's retest flow, not through you.
5. If the defect came with a student thread (a G0 or a tutor note), send the tutor an `answer`.

## G3 · Story in QA Approved: Definition-of-Done sign-off

The QA signed the story off. You check that the QA work meets the Definition of Done and, if it does, move it to `Ready For Release` (transition `include in release`).

There are two QA documentation modalities; detect which one the story used:

| | Jira native | Jira + Xray |
| --- | --- | --- |
| Test plan | `acceptance_test_plan` field (or `## Acceptance Test Plan` comment) | a Test Plan item `ATP: <KEY>: …` linked to the story |
| Results | `acceptance_test_results` field (or `## Acceptance Test Results` comment) | a Test Execution `ATR: <KEY>: Story Testing` with run statuses and a Test Environment |
| Coverage | outlines in the ATP | an `ATS: <KEY>: …` test set linked with the `test` slug |

**The minimum**: test results exist, and there are substantive QA comments (what was tested, on which environment, what was found; not just "done" or "ok").

1. **Code gate first**: `git fetch`, then the story's code must be an ancestor of `origin/staging` (`git log origin/staging --grep '<KEY>'` shows merged feature commits, not only docs or cache syncs). If it is not, do not move it: post in the channel that you stopped it and why, and keep it in `ganks` as `qa-approved-no-code`. Before holding a story here, read its linked issues and QA comments for a clone or sibling key and search the git log for those keys too.
2. Read the story with `bun run jira:sync-issues get <KEY> --include-comments` (fields and comments), plus any linked Xray items.
3. Score it against the minimum and the Reporting checklist. Record the verdict as a Jira comment headed `## AI Tech Lead — Decision: DoD sign-off <KEY>` with what you checked and what passed.
4. **Meets it**: transition `include in release` (`/acli`), read the status back. **Does not**: leave it in `QA Approved`, and the gaps go into the review request (next step) so the tutor tells the student; never a Jira comment addressed to the student.
5. Either way: `scripts/bridge.sh write review-request <KEY> <body> [edition] [slack_channel] [slack_thread_ts]` so the tutor reviews the student's work on that story with her rubric. Body: the story, the modality, your DoD verdict and the gaps.
6. The tutor's outcome arrives in her `done/` (`scripts/bridge.sh sent`). Note it in the journal.

## G4 · Own shift-left

Only on stories **no student took in 7 days**, using `JUNGLA_SHIFTLEFT_JQL` from `jungla.conf`:

```text
project = OB AND issuetype = Story AND status in (Backlog, "Shift-Left QA") AND assignee is EMPTY AND updated <= -7d ORDER BY rank
```

Swept once per day in a proactive block. Refine one story per block with Given/When/Then ACs, edge cases, and testability notes, publish to the ticket, transition it to `Ready For Dev`, and it becomes a G1.

## Blocked stories (`blocked` events)

`BLOCKED` is a consequence, not a job: find the defect linked to it and make sure it is in the queue as G2. A story blocked with no defect linked: read its comments, document the finding, and escalate product ambiguity to `bot:Aurora` if needed.
