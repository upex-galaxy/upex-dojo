# Proactive missions and recurring duties

When no gank is waiting and no heavy worker is running, the watcher's `PROACTIVE` slot gives you one block of work (`references/routine.md` Phase 2). Take the first mission with `status: ready` in `state.json` `missions` and do **one slice**: one OpenCode worker, or about an hour of your own reading and writing. A slice ends with a journal line and, when it produced something, a PR against `staging`, a Jira item, or a channel post.

## Initial backlog (UPEX Obi Wan)

Copied into `state.json` `missions` on the first day.

| Id | Mission | Status | Notes |
| --- | --- | --- | --- |
| m1 | `data-testid` coverage audit | ready | Audit interactive elements across `/components`, `/dashboard`, `/login`, `/register`, and `/guide` against the kebab-case `{context}-{element}-{identifier?}` rule in `.agents/instructions/agent-project.md`. Never rename an existing `data-testid` without checking QA impact. |
| m2 | OpenAPI and API parity audit | ready | Compare `app/api/` routes (`auth/`, `tasks/`, `docs/`, `swagger.json/`) against `/api/swagger.json` and the `/guide` integration docs; open `OB` stories or defects for gaps. |
| m3 | Multi-tenant & task-limit hardening | ready | Verify `session.user.id` filtering and the 30-task cap (`lib/task-limit.ts`) across all task endpoints and Drizzle queries; add missing unit tests. |
| m4 | Backlog & context freshness | ready | Keep `OB` student stories hydrated and linked to accurate product/API/data context; escalate product-scope questions to `bot:Aurora`. |
| m5 | Wednesday sprint review in `#jungla-obiwan` | ready | Every Wednesday at Phase 4 close: blocked stories, open defects, stories ready for QA, and decisions taken, so the owners can review. |

## Recurring duties

These are not missions with an end; they run on their own clock.

- **Student stock (Q2).** Keep about `JUNGLA_STOCK_TARGET` (20) stories open for students (`JUNGLA_STOCK_JQL`), adding about 10 per week: `/autonomous-delivery discovery` within its `discovery_definitions` cap per run. Record `stock.last_discovery`.
- **Neon PostgreSQL DB audit.** Once a day: read-only check on `DATABASE_URL` (schema in `db/schema.ts`) for orphan rows, broken user/task relations, or stuck states that break the app for students. What you change goes to the journal with the exact SQL; never run destructive schema changes without owner confirmation (`autonomous_delivery.migrations` in `.agents/project.yaml`).
- **DB cleanup.** Weekly or when the audit asks for it: remove stale test data students left behind that slows or breaks the app, while preserving the demo seed accounts defined in `db/seed.ts`.
- **G4 sweep.** Once a day (`references/ganks.md` § G4) using `JUNGLA_SHIFTLEFT_JQL`.
