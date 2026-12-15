'use client';

import type { QaConfig } from './qa-config';
import { PracticeLogin } from '@features/identity-ui';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { QaSections } from './QaSections';

export interface QaShellProps {
  config: QaConfig
  isAuthenticated: boolean
  practiceLoginEnabled: boolean
}

const SECTIONS = [
  { id: 'start', label: '1. Start' },
  { id: 'ui', label: '2. UI Practice' },
  { id: 'api', label: '3. API & OpenAPI' },
  { id: 'database', label: '4. Database' },
  { id: 'selectors', label: '5. Selectors' },
  { id: 'help', label: '6. Help' },
];

export function QaShell({
  config,
  isAuthenticated,
  practiceLoginEnabled,
}: QaShellProps) {
  const handleJump = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pb-16" data-testid="qa-page">
      <div className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-sky-50 via-background to-background dark:from-[#060B16] dark:via-[#0B1528] dark:to-background">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-20 left-1/4 w-72 h-72 bg-sky-400/15 dark:bg-sky-500/15 rounded-full blur-3xl" />
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-amber-400/15 dark:bg-amber-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-[1120px] mx-auto px-4 py-10 sm:py-12 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="font-mono text-xs">
              Jira
              {' '}
              {config.projectKey}
              {' '}
              · Staging
            </Badge>
            <Badge variant="outline" className="text-xs text-sky-700 dark:text-sky-300 border-sky-500/40 bg-sky-500/10">
              {config.stagingOrigin.replace('https://', '')}
            </Badge>
          </div>

          <div className="space-y-2 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" data-testid="qa-title">
              Software Testability Guide for QA
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Everything community testers and AI agents need to automate UPEX Obi Wan UI components, REST endpoints, and read-only database checks safely.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <PracticeLogin
              enabled={practiceLoginEnabled}
              isAuthenticated={isAuthenticated}
              compact
            />
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <Link href={config.paths.exercises}>
                Practice UI
                <ArrowDown className="h-4 w-4 shrink-0" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-[1120px] mx-auto px-4 pt-8">
        <div className="lg:hidden mb-6">
          <label htmlFor="qa-jump-select" className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
            Jump to section
          </label>
          <select
            id="qa-jump-select"
            defaultValue="start"
            onChange={event => handleJump(event.target.value)}
            className="w-full min-h-11 rounded-md border border-input bg-card px-3 py-2 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-testid="qa-jump-select"
          >
            {SECTIONS.map(section => (
              <option key={section.id} value={section.id}>
                {section.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-8 items-start">
          <aside className="hidden lg:block sticky top-24 space-y-2" aria-label="On this page">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-2">
              On this page
            </p>
            <nav className="flex flex-col space-y-1">
              {SECTIONS.map(section => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="rounded-md px-2.5 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="min-w-0">
            <QaSections
              config={config}
              isAuthenticated={isAuthenticated}
              practiceLoginEnabled={practiceLoginEnabled}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
