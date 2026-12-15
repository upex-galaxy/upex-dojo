'use client';

import { BookOpen, Database, ExternalLink, FileJson, Globe, Key, Server, TestTube2 } from 'lucide-react';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CopyField } from './CopyField';

const OPENAPI_MCP_CONFIG = `{
  "mcpServers": {
    "upex-obi-wan-api": {
      "command": "npx",
      "args": ["-y", "@ivotoby/openapi-mcp-server"],
      "env": {
        "OPENAPI_SPEC_URL": "https://obiwan.upexgalaxy.com/api/openapi.json",
        "API_BASE_URL": "https://obiwan.upexgalaxy.com"
      }
    }
  }
}`;

const DBHUB_CONFIG = `{
  "mcpServers": {
    "upex-obi-wan-db": {
      "command": "npx",
      "args": ["-y", "@bytebase/dbhub", "--transport", "stdio"],
      "env": {
        "DSN": "postgresql://<DBHUB_USER>:<DBHUB_PASSWORD>@<DBHUB_HOST>:<DBHUB_PORT>/<DBHUB_DATABASE>?sslmode=require"
      }
    }
  }
}`;

export function GuideView() {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-10 sm:py-12 space-y-8" data-testid="guide-page">
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <BookOpen className="h-7 w-7 text-sky-700 dark:text-sky-300 shrink-0" />
          <h1 className="text-3xl sm:text-4xl font-bold" data-testid="guide-title">
            Backend Integration Guide
          </h1>
        </div>
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
          Connect automated API tests, OpenAPI MCP clients, and read-only PostgreSQL checks to UPEX Obi Wan.
        </p>
      </div>

      <Card className="border-primary/40 bg-primary/5" data-testid="credentials-cta-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TestTube2 className="h-5 w-5 text-sky-700 dark:text-sky-300 shrink-0" />
            Looking for QA setup, selectors, or database access?
          </CardTitle>
          <CardDescription>
            Start at the community QA Testability Guide for one-click private practice boards, live OpenAPI links, and restricted database request steps in #gremio-proyectos.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild data-testid="guide-qa-button">
            <Link href="/qa">
              Open /qa Testability Guide
            </Link>
          </Button>
          <Button asChild variant="outline" data-testid="api-docs-button">
            <Link href="/api/docs" target="_blank" rel="noopener noreferrer">
              <FileJson className="h-4 w-4 shrink-0" />
              Open Swagger UI
              <ExternalLink className="h-4 w-4 shrink-0" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      <Card data-testid="architecture-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Server className="h-5 w-5 text-sky-700 dark:text-sky-300 shrink-0" />
            System Architecture
          </CardTitle>
          <CardDescription>
            How the frontend, REST API, and Neon PostgreSQL database connect
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 py-4" data-testid="architecture-diagram">
            <div className="flex flex-col items-center">
              <div className="w-36 h-24 bg-sky-50 dark:bg-sky-950/60 border border-sky-500/60 rounded-lg flex flex-col items-center justify-center">
                <Globe className="h-7 w-7 text-sky-700 dark:text-sky-400" />
                <span className="text-sm font-medium mt-1">Frontend</span>
              </div>
              <span className="text-xs text-muted-foreground mt-2">Next.js 15 App Router</span>
            </div>

            <div className="hidden md:block text-2xl text-muted-foreground">&rarr;</div>
            <div className="md:hidden text-2xl text-muted-foreground">&darr;</div>

            <div className="flex flex-col items-center">
              <div className="w-36 h-24 bg-amber-50 dark:bg-amber-950/50 border border-amber-500/60 rounded-lg flex flex-col items-center justify-center">
                <Server className="h-7 w-7 text-amber-700 dark:text-amber-400" />
                <span className="text-sm font-medium mt-1">REST API</span>
              </div>
              <span className="text-xs text-muted-foreground mt-2">Auth.js + JWT Bearer</span>
            </div>

            <div className="hidden md:block text-2xl text-muted-foreground">&rarr;</div>
            <div className="md:hidden text-2xl text-muted-foreground">&darr;</div>

            <div className="flex flex-col items-center">
              <div className="w-36 h-24 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-500/60 rounded-lg flex flex-col items-center justify-center">
                <Database className="h-7 w-7 text-emerald-700 dark:text-emerald-400" />
                <span className="text-sm font-medium mt-1">Database</span>
              </div>
              <span className="text-xs text-muted-foreground mt-2">PostgreSQL (Neon)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Accordion type="multiple" defaultValue={['openapi', 'database']} className="space-y-4" data-testid="guide-accordions">
        <AccordionItem value="openapi" className="border rounded-lg px-4">
          <AccordionTrigger className="text-base font-semibold" data-testid="accordion-openapi">
            <span className="flex items-center gap-2">
              <FileJson className="h-4 w-4 text-sky-700 dark:text-sky-300 shrink-0" />
              OpenAPI MCP &amp; REST Authentication
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-4 pt-2 pb-4 text-sm text-muted-foreground">
            <p>
              Fetch the live OpenAPI 3.0.0 schema from
              {' '}
              <Link href="/api/openapi.json" target="_blank" rel="noopener noreferrer" className="text-sky-700 dark:text-sky-300 underline underline-offset-4">
                /api/openapi.json
              </Link>
              {' '}
              (or the compatibility alias
              {' '}
              <code>/api/swagger.json</code>
              ). Every task endpoint accepts either a session cookie or a 24-hour Bearer token from
              {' '}
              <code>POST /api/auth/login</code>
              .
            </p>
            <CopyField label="OpenAPI MCP configuration" value={OPENAPI_MCP_CONFIG} multiline />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="database" className="border rounded-lg px-4">
          <AccordionTrigger className="text-base font-semibold" data-testid="accordion-database">
            <span className="flex items-center gap-2">
              <Key className="h-4 w-4 text-sky-700 dark:text-sky-300 shrink-0" />
              Database Access (Read-only QA Role)
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-4 pt-2 pb-4 text-sm text-muted-foreground">
            <p>
              Database credentials are distributed exclusively through the
              {' '}
              <strong className="text-foreground">#gremio-proyectos</strong>
              {' '}
              Slack Canvas under
              {' '}
              <Badge variant="secondary">UPEX Obi Wan (OB) / Database access</Badge>
              . Never commit connection strings to git or paste them in chat.
            </p>
            <CopyField label="DBHub MCP template (replace placeholders locally)" value={DBHUB_CONFIG} multiline />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
