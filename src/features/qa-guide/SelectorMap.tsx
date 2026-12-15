'use client';

import type { QaSelectorRow } from './qa-config';
import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export interface SelectorMapProps {
  rows: QaSelectorRow[]
}

export function SelectorMap({ rows }: SelectorMapProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return rows;
    }
    return rows.filter(
      row =>
        row.testId.toLowerCase().includes(normalized)
        || row.surface.toLowerCase().includes(normalized)
        || row.purpose.toLowerCase().includes(normalized)
        || row.route.toLowerCase().includes(normalized),
    );
  }, [query, rows]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Filter selectors by testid, route, or surface..."
            aria-label="Filter data-testid selectors"
            className="pl-9"
            data-testid="qa-selector-search"
          />
        </div>
        <div className="flex items-center gap-3">
          {query && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setQuery('')}
              data-testid="qa-selector-clear"
            >
              <X className="h-4 w-4 shrink-0" />
              Clear
            </Button>
          )}
          <span className="text-xs text-muted-foreground" role="status" aria-live="polite">
            {filtered.length}
            {' '}
            /
            {rows.length}
            {' '}
            selectors
          </span>
        </div>
      </div>

      {filtered.length === 0
        ? (
            <div className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              No selectors match &ldquo;
              {query}
              &rdquo;.
            </div>
          )
        : (
            <>
              <div className="hidden md:block overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-sm">
                  <thead className="bg-muted/60 text-left">
                    <tr>
                      <th className="p-3 font-semibold">Surface</th>
                      <th className="p-3 font-semibold">data-testid</th>
                      <th className="p-3 font-semibold">Route</th>
                      <th className="p-3 font-semibold">Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(row => (
                      <tr key={`${row.surface}-${row.testId}`} className="border-t border-border/70">
                        <td className="p-3 whitespace-nowrap">
                          <Badge variant="secondary">{row.surface}</Badge>
                        </td>
                        <td className="p-3 font-mono text-xs text-sky-700 dark:text-sky-300 whitespace-nowrap">
                          {row.testId}
                        </td>
                        <td className="p-3 font-mono text-xs text-muted-foreground whitespace-nowrap">
                          {row.route}
                        </td>
                        <td className="p-3 text-muted-foreground">{row.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 md:hidden">
                {filtered.map(row => (
                  <div
                    key={`mobile-${row.surface}-${row.testId}`}
                    className="rounded-lg border border-border bg-card/70 p-3.5 space-y-2 text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="secondary">{row.surface}</Badge>
                      <span className="font-mono text-xs text-muted-foreground">{row.route}</span>
                    </div>
                    <p className="font-mono text-xs text-sky-700 dark:text-sky-300 break-all">{row.testId}</p>
                    <p className="text-xs text-muted-foreground">{row.purpose}</p>
                  </div>
                ))}
              </div>
            </>
          )}
    </div>
  );
}
