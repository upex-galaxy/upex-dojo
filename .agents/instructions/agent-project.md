---
id: project
title: "Project instructions"
load_when: "anything specific to this project: its own rules, conventions, exceptions and its reading of shared doctrine"
triggers: []
paths: []
---

# Project instructions

> Section `project` of the project instructions: the project-owned overlay. Every other file in `.agents/instructions/` is shared doctrine that `bun sync` keeps in step with the boilerplate; this one holds what is true only for this repository, and no sync ever touches it. A rule here may narrow a shared rule for this project and must say which one; it never silently contradicts a Critical Rule.

<!-- Add one `##` heading per topic. Name the source of truth for any value that changes (Critical Rule #17); keep values themselves in `.agents/project.yaml` or the tracker. -->

## Product Overview

UPEX Obi Wan (Jira project `OB`, Onboarding) is a QA automation practice platform used as a target for UI (Playwright), API, and database testing by UPEX students and external automation repos:

- **Frontend:** Public component gallery (24 UI components) for testing practice (`/components`), plus an integration guide (`/guide`).
- **Dashboard:** Authenticated Kanban task board with drag & drop (`/dashboard`, `/dashboard/profile`) using `@dnd-kit`.
- **Backend:** REST API under `app/api/` with Auth.js v5 (JWT + Credentials), tasks CRUD, and OpenAPI 3.0 docs (`/api/docs`, `/api/swagger.json`).
- **Database:** PostgreSQL on Neon with Drizzle ORM (`db/schema.ts`, `db/index.ts`, `db/seed.ts`) and strict multi-tenant `userId` isolation.

Environment URLs and project metadata live in `.agents/project.yaml`.

## Git Strategy (this repository)

`git-flow-master` reads the strategy and policy from `git_strategy:` in `.agents/project.yaml`:

- **`staging` is the active default and deployment branch** (auto-deployed via Vercel to the domain in `.agents/project.yaml`).
- **`main` is obsolete and read-only** — never target PRs or pushes to `main`.
- Cut feature, fix, and chore branches from `origin/staging` and merge back into `staging` via PR.

## Architecture & Data Model

- `app/api/`: `auth/` (NextAuth + `register` + `me`), `tasks/` (CRUD + `[id]/status` PATCH for drag & drop), `docs/` (Swagger UI), `swagger.json/` (OpenAPI spec).
- `app/dashboard/`: protected routes and `components/` (`TaskBoard`, `TaskCard`, `TaskColumn`, `TaskModal`).
- `app/login/`, `app/register/`, `app/components/`, `app/guide/`: auth, component gallery, and backend guide routes.
- `components/ui/`: shadcn/ui primitives; `lib/`: `auth.ts`, `swagger.ts`, `task-limit.ts`, `utils.ts`; `db/`: Drizzle schema, client, seed, migrations.
- **Tables:** `users` (`id`, `email`, `passwordHash`, `name`) -> `tasks` (cascade delete).
- **Task domain rules:** status `'backlog' | 'in_progress' | 'done'`, priority `'low' | 'medium' | 'high'`, hard cap of **30 tasks per user** (`lib/task-limit.ts`).
- **Demo seed accounts:** seeded via `bun run db:seed` (definitions live in `db/seed.ts`).

## App-Specific Code & QA Conventions

- **Testing attributes (`data-testid`):** Every interactive element MUST carry a `data-testid` attribute using kebab-case `{context}-{element}-{identifier?}` (e.g., `login-submit-button`, `task-card-{id}`, `column-backlog`). Never rename an existing `data-testid` without checking QA impact.
- **Frontend:** Prefer Server Components (`"use client"` only when hooks, events, or browser APIs are required). Use Tailwind utility classes with `cn()` from `@/lib/utils`, `next-themes` for dark mode, and `react-hook-form` + `zod` for forms.
- **Backend & security:** Validate all inputs with Zod; authenticate via `auth()` from `@/lib/auth`; filter every task query by `session.user.id` (multi-tenant isolation); use Drizzle transactions for multi-write operations; hash passwords with `bcryptjs` (10 rounds); never expose `passwordHash` or production stack traces.
- **API response shapes:** `{ data }` on single-resource success, `{ error: 'Message' }` on 4xx/5xx, and `{ tasks: [...], meta: { count, maxAllowed, remaining } }` on task listings.
- **File naming:** Components in `PascalCase` (`TaskCard.tsx`), utilities in `camelCase` (`taskLimit.ts`), Next.js routes as `route.ts` / `page.tsx`.
- **Scripts:** Read `package.json` for exact dev, build, lint, typecheck, and `db:*` commands (Critical Rule #10).

## Project context skills

The `<aspect>-context` skills this project created (`/project-context context-skill`), one row each. The prompt hook routes a prompt that matches a row's Triggers to that skill's `SKILL.md`, and `bun run docs:check` counts a skill listed here as rostered. This file survives `bun sync`, so a row here keeps routing after every update; the shared skills section does not. Triggers are backticked, case-insensitive regexes separated by commas; write a `|` inside one as `\|`. The optional `Unless` column lists backticked section ids or project-skill slugs: when one of those rows fires on the same prompt, this row does not route, unless the prompt names this skill or a `ROUTE-SCOPE:` line names its id. Use it for a broad row, such as a persona skill, that must stay off coding prompts. Add the column to the header too, or no reader sees it.

<!-- project-skills:start -->
| Skill | Load when | Triggers | Loaded by | Unless |
| --- | --- | --- | --- | --- |
| `jungla` | El Jungla de UPEX Obi Wan (`OB`) FDE session, daily routine, ganks, or tutor bridge | `\b(?:el\s+)?jungla\b`, `jungla-obiwan`, `\bgank(?:ear\|s)?\b`, `forward-deployed engineer` | `jungla-obiwan` agent | `ticket-work`, `code-quickref`, `git` |
<!-- project-skills:end -->
