'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export interface CopyFieldProps {
  label: string
  value: string
  copyTestId?: string
  multiline?: boolean
}

export function CopyField({ label, value, copyTestId, multiline = false }: CopyFieldProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        setStatus('failed');
        return;
      }
      await navigator.clipboard.writeText(value);
      setStatus('copied');
      setTimeout(setStatus, 2000, 'idle');
    }
    catch {
      setStatus('failed');
    }
  };

  return (
    <div className="rounded-lg border border-border bg-background/80 p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            void handleCopy();
          }}
          data-testid={copyTestId}
        >
          {status === 'copied'
            ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  Copied
                </>
              )
            : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" />
                  Copy
                </>
              )}
        </Button>
      </div>

      {multiline
        ? (
            <pre className="overflow-x-auto rounded-md bg-slate-950 p-3 text-xs sm:text-sm text-slate-100 select-all">
              <code>{value}</code>
            </pre>
          )
        : (
            <div className="overflow-x-auto rounded-md bg-slate-950 px-3 py-2 text-xs sm:text-sm font-mono text-cyan-300 select-all whitespace-nowrap">
              {value}
            </div>
          )}

      <p className="sr-only" role="status" aria-live="polite">
        {status === 'copied' ? `${label} copied to clipboard.` : status === 'failed' ? `Clipboard unavailable. Select ${label} manually.` : ''}
      </p>
      {status === 'failed' && (
        <p className="text-xs text-amber-300">
          Clipboard permission was blocked. Click the text above to select and copy it manually.
        </p>
      )}
    </div>
  );
}
