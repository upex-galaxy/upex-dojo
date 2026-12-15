'use client';

import type { QaConfig } from './qa-config';
import { PracticeLogin } from '@features/identity-ui';
import { Blocks, Database, ExternalLink, FileJson, HelpCircle, ShieldAlert, Terminal } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CopyField } from './CopyField';
import { SelectorMap } from './SelectorMap';

export interface QaSectionsProps {
  config: QaConfig
  isAuthenticated: boolean
  practiceLoginEnabled: boolean
}

export function QaSections({
  config,
  isAuthenticated,
  practiceLoginEnabled,
}: QaSectionsProps) {
  const absoluteSpecUrl = `${config.stagingOrigin}${config.paths.spec}`;
  const absoluteLegacySpecUrl = `${config.stagingOrigin}${config.paths.legacySpec}`;

  const apiSnippet = [
    `BASE="${config.stagingOrigin}"`,
    'EMAIL="qa-$(uuidgen | tr A-Z a-z)@example.invalid"',
    'PASS="Practice-$(openssl rand -hex 12)"',
    'curl -sS -X POST "$BASE/api/auth/register" -H "Content-Type: application/json" \\',
    '  -d "{\\"name\\":\\"QA Runner\\",\\"email\\":\\"$EMAIL\\",\\"password\\":\\"$PASS\\"}"',
    'TOKEN=$(curl -sS -X POST "$BASE/api/auth/login" -H "Content-Type: application/json" \\',
    '  -d "{\\"email\\":\\"$EMAIL\\",\\"password\\":\\"$PASS\\"}" | jq -r .access_token)',
    'curl -sS "$BASE/api/tasks" -H "Authorization: Bearer $TOKEN"',
  ].join('\n');

  const playwrightSnippet = [
    `npx playwright-cli open "${config.stagingOrigin}/components/input/buttons"`,
    'npx playwright-cli snapshot',
    'npx playwright-cli click "[data-testid=click-button]"',
  ].join('\n');

  return (
    <div className="space-y-12">
      <section id="start" className="scroll-mt-24 space-y-4" data-testid="qa-section-start">
        <div className="flex items-center gap-2">
          <Badge variant="outline">1. Start</Badge>
          <h2 className="text-2xl font-bold">Choose your entry path</h2>
        </div>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          UPEX Obi Wan separates anonymous UI drills from private Kanban board state and restricted database access.
          Pick the surface you are testing below:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-border bg-card p-4 space-y-2">
            <h3 className="font-semibold text-base">Public UI Exercises</h3>
            <p className="text-sm text-muted-foreground">
              No login required. Open any component in the catalog and practice selectors immediately.
            </p>
            <Link
              href={config.paths.exercises}
              className="inline-flex text-sm text-sky-700 hover:text-sky-600 dark:text-sky-300 dark:hover:text-sky-200 underline underline-offset-4"
            >
              Open component catalog
            </Link>
          </div>

          <div className="rounded-xl border border-border bg-card p-4 space-y-2">
            <h3 className="font-semibold text-base">Private Practice Board</h3>
            <p className="text-sm text-muted-foreground">
              One-click disposable session or standard registration so your tasks stay isolated from other testers.
            </p>
            <PracticeLogin
              enabled={practiceLoginEnabled}
              isAuthenticated={isAuthenticated}
              compact
            />
          </div>

          <div className="rounded-xl border border-border bg-card p-4 space-y-2">
            <h3 className="font-semibold text-base">
              Jira Project (
              {config.projectKey}
              )
            </h3>
            <p className="text-sm text-muted-foreground">
              Track onboarding stories, acceptance criteria, and defects in the UPEX Guild Jira workspace.
            </p>
            <Link
              href={config.jiraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-sky-700 hover:text-sky-600 dark:text-sky-300 dark:hover:text-sky-200 underline underline-offset-4"
              data-testid="qa-jira-link"
            >
              Open Jira
              {' '}
              {config.projectKey}
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      <section id="ui" className="scroll-mt-24 space-y-4" data-testid="qa-section-ui">
        <div className="flex items-center gap-2">
          <Badge variant="outline">2. UI</Badge>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Blocks className="h-5 w-5 text-sky-700 dark:text-sky-300 shrink-0" />
            First UI verification
          </h2>
        </div>

        <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-muted-foreground">
          <li>
            Open
            {' '}
            <Link href="/components/input/buttons" className="text-sky-700 hover:text-sky-600 dark:text-sky-300 dark:hover:text-sky-200 underline underline-offset-4">
              /components/input/buttons
            </Link>
            {' '}
            without signing in.
          </li>
          <li>
            Click
            {' '}
            <code>[data-testid=&quot;click-button&quot;]</code>
            {' '}
            once.
          </li>
          <li>
            <strong className="text-foreground">Expected result:</strong>
            {' '}
            <code>[data-testid=&quot;click-count&quot;]</code>
            {' '}
            updates from
            <code>0</code>
            {' '}
            to
            <code>1</code>
            .
          </li>
        </ol>

        <CopyField
          label="Playwright CLI quick check"
          value={playwrightSnippet}
          copyTestId="qa-playwright-copy"
          multiline
        />
      </section>

      <section id="api" className="scroll-mt-24 space-y-4" data-testid="qa-section-api">
        <div className="flex items-center gap-2">
          <Badge variant="outline">3. API</Badge>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <FileJson className="h-5 w-5 text-sky-700 dark:text-sky-300 shrink-0" />
            OpenAPI contract and Bearer auth
          </h2>
        </div>

        <p className="text-sm sm:text-base text-muted-foreground">
          Use the live OpenAPI 3.0.0 contract for API automation, OpenAPI MCP servers, or interactive requests in Swagger UI.
          Paths in the spec already include
          {' '}
          <code>/api</code>
          .
        </p>

        <div className="flex flex-wrap gap-3">
          <Button asChild data-testid="qa-docs-link">
            <Link href={config.paths.docs} target="_blank" rel="noopener noreferrer">
              Open Swagger UI
              <ExternalLink className="h-4 w-4 shrink-0" />
            </Link>
          </Button>
          <Button asChild variant="outline" data-testid="qa-spec-link">
            <Link href={config.paths.spec} target="_blank" rel="noopener noreferrer">
              Open /api/openapi.json
              <ExternalLink className="h-4 w-4 shrink-0" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={config.paths.guide}>
              Read deep backend guide
            </Link>
          </Button>
        </div>

        <CopyField
          label="Preferred OpenAPI JSON URL (alias also active at /api/swagger.json)"
          value={absoluteSpecUrl}
          copyTestId="qa-spec-copy"
        />

        <p className="text-xs text-muted-foreground">
          Legacy compatibility alias:
          {' '}
          <Link href={config.paths.legacySpec} target="_blank" rel="noopener noreferrer" className="text-sky-700 dark:text-sky-300 underline underline-offset-4">
            {absoluteLegacySpecUrl}
          </Link>
        </p>

        <div className="rounded-lg border border-border bg-card/60 p-4 space-y-2 text-sm">
          <p className="font-semibold text-foreground">Unattended runner environment slots</p>
          <p className="text-muted-foreground">
            Generate a fresh disposable account per run (recommended) or store reusable private runner credentials in:
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {config.runnerEnvVars.map(envVar => (
              <code key={envVar} className="text-xs font-mono px-2 py-1 rounded bg-muted text-sky-700 dark:text-sky-300">
                {envVar}
              </code>
            ))}
          </div>
        </div>

        <CopyField
          label="Register, exchange JWT Bearer token, and list tasks (expected: 201, 200, 200)"
          value={apiSnippet}
          copyTestId="qa-api-snippet-copy"
          multiline
        />
      </section>

      <section id="database" className="scroll-mt-24 space-y-4" data-testid="qa-section-database">
        <div className="flex items-center gap-2">
          <Badge variant="outline">4. Database</Badge>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Database className="h-5 w-5 text-sky-700 dark:text-sky-300 shrink-0" />
            Read-only PostgreSQL access
          </h2>
        </div>

        <div className="rounded-xl border border-amber-500/40 bg-amber-50/80 dark:bg-amber-950/25 p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-semibold text-sm">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>Credentials are never published in git or on this page</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            To obtain a scoped read-only QA database connection, open Slack, go to
            {' '}
            <strong className="text-foreground">{config.slackChannel}</strong>
            , open the channel Canvas, and navigate to
            {' '}
            <strong className="text-foreground">{config.canvasSectionTitle}</strong>
            . Save the credentials in your local secret manager.
          </p>
          {config.canvasUrl
            ? (
                <Button asChild variant="outline" size="sm" data-testid="qa-canvas-link">
                  <Link href={config.canvasUrl} target="_blank" rel="noopener noreferrer">
                    Open
                    {' '}
                    {config.slackChannel}
                    {' '}
                    Canvas
                    <ExternalLink className="h-4 w-4 shrink-0" />
                  </Link>
                </Button>
              )
            : (
                <p className="text-xs text-muted-foreground" data-testid="qa-canvas-link">
                  Slack path:
                  {' '}
                  <code>{config.slackChannel}</code>
                  {' '}
                  &rarr; Canvas &rarr;
                  {' '}
                  <code>{config.canvasSectionTitle}</code>
                </p>
              )}
        </div>

        <div className="rounded-lg border border-border bg-card/60 p-4 space-y-3 text-sm">
          <p className="font-semibold text-foreground">Expected environment variable names</p>
          <p className="text-muted-foreground">
            The app uses
            {' '}
            <code>DATABASE_URL</code>
            {' '}
            internally (never distributed). Community testers use a scoped read-only role via:
          </p>
          <div className="flex flex-wrap gap-2">
            {config.dbEnvVars.map(envVar => (
              <code key={envVar} className="text-xs font-mono px-2 py-1 rounded bg-muted text-sky-700 dark:text-sky-300">
                {envVar}
              </code>
            ))}
          </div>
        </div>

        <CopyField
          label="TLS PostgreSQL URI template (placeholders only)"
          value={config.dbUriTemplate}
          copyTestId="qa-db-uri-copy"
        />

        <CopyField
          label="Connectivity check (expected result: 1)"
          value="SELECT 1 AS ok;"
          copyTestId="qa-db-check-copy"
        />
      </section>

      <section id="selectors" className="scroll-mt-24 space-y-4" data-testid="qa-section-selectors">
        <div className="flex items-center gap-2">
          <Badge variant="outline">5. Selectors</Badge>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Terminal className="h-5 w-5 text-sky-700 dark:text-sky-300 shrink-0" />
            Stable data-testid reference
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Every key interactive control carries a kebab-case
          {' '}
          <code>data-testid</code>
          {' '}
          attribute. Filter by surface, route, or selector name below.
        </p>
        <SelectorMap rows={config.selectors} />
      </section>

      <section id="help" className="scroll-mt-24 space-y-4" data-testid="qa-section-help">
        <div className="flex items-center gap-2">
          <Badge variant="outline">6. Help</Badge>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-sky-700 dark:text-sky-300 shrink-0" />
            Troubleshooting
          </h2>
        </div>

        <div className="space-y-3">
          {config.troubleshooting.map(item => (
            <details
              key={item.id}
              className="group rounded-lg border border-border bg-card/60 p-4"
              open={item.id === 'missing-session'}
            >
              <summary className="cursor-pointer list-none font-semibold text-sm sm:text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                {item.symptom}
              </summary>
              <div className="mt-3 space-y-1.5 text-sm text-muted-foreground border-t border-border/60 pt-3">
                <p>
                  <strong className="text-foreground">Cause: </strong>
                  {item.cause}
                </p>
                <p>
                  <strong className="text-foreground">Fix: </strong>
                  {item.fix}
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
