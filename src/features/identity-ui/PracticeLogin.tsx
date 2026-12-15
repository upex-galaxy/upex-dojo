'use client';

import { resolveSafeDashboardRedirect } from '@platform/safe-redirect';
import { AlertCircle, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

export interface PracticeLoginProps {
  enabled: boolean
  isAuthenticated?: boolean
  callbackUrl?: string | null
  compact?: boolean
}

interface DisposableCredentials {
  email: string
  password: string
}

function createDisposableCredentials(): DisposableCredentials {
  const bytes = new Uint8Array(24);
  window.crypto.getRandomValues(bytes);
  const password = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
  const id = typeof window.crypto.randomUUID === 'function'
    ? window.crypto.randomUUID()
    : password.slice(0, 16);
  return {
    email: `qa-${id}@example.invalid`,
    password,
  };
}

export function PracticeLogin({
  enabled,
  isAuthenticated = false,
  callbackUrl,
  compact = false,
}: PracticeLoginProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const pendingPairRef = useRef<DisposableCredentials | null>(null);

  if (isAuthenticated) {
    return (
      <div className="flex flex-wrap items-center gap-3" data-testid="practice-login-authenticated">
        <Button asChild className={compact ? 'w-full sm:w-auto' : 'w-full'} data-testid="practice-open-board-link">
          <Link href="/dashboard">
            Open my board
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </Button>
      </div>
    );
  }

  if (!enabled) {
    return null;
  }

  const registerDisposableUser = async (): Promise<DisposableCredentials> => {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const candidate = createDisposableCredentials();
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'QA Practice User',
          email: candidate.email,
          password: candidate.password,
        }),
      });

      if (response.status === 201) {
        return candidate;
      }
      if (response.status === 409 && attempt === 0) {
        continue;
      }
      if (response.status === 429) {
        throw new Error('Too many practice board requests. Wait a moment and try again, or sign in manually.');
      }
      throw new Error('Could not create a temporary practice account. Please try manual registration.');
    }
    throw new Error('Could not create a temporary practice account.');
  };

  const handleQuickEntry = async () => {
    if (isLoading) {
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const credentials = pendingPairRef.current ?? (await registerDisposableUser());
      pendingPairRef.current = credentials;

      const signInResult = await signIn('credentials', {
        email: credentials.email,
        password: credentials.password,
        redirect: false,
      });

      if (signInResult?.error) {
        setError('Practice account was created, but sign-in failed. Click again to retry or sign in manually.');
        return;
      }

      const meResponse = await fetch('/api/auth/me', { cache: 'no-store' });
      if (!meResponse.ok) {
        setError('Session verification failed. Click again to retry or sign in manually.');
        return;
      }

      pendingPairRef.current = null;
      const target = resolveSafeDashboardRedirect(callbackUrl);
      router.push(target);
      router.refresh();
    }
    catch (caught) {
      const message = caught instanceof Error
        ? caught.message
        : 'Unable to start a private practice board right now.';
      setError(message);
    }
    finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={compact ? 'space-y-3' : 'rounded-xl border border-primary/40 bg-primary/10 p-4 sm:p-5 space-y-3'}
      data-testid="practice-login-card"
    >
      {!compact && (
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Instant private practice board</span>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Creates an isolated disposable account in one click so your tasks never collide with other testers.
          </p>
        </div>
      )}

      {error && (
        <Alert variant="destructive" role="alert" data-testid="practice-login-error">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Button
        type="button"
        onClick={() => {
          void handleQuickEntry();
        }}
        disabled={isLoading}
        className={compact ? 'w-full sm:w-auto' : 'w-full'}
        data-testid="practice-login-button"
      >
        {isLoading
          ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                Creating private board...
              </>
            )
          : (
              <>
                <Sparkles className="h-4 w-4 shrink-0" />
                Try a private board
              </>
            )}
      </Button>

      <p className="text-xs text-muted-foreground">
        Signing out closes access to this temporary board. Use
        {' '}
        <Link href="/register" className="text-sky-700 hover:text-sky-600 dark:text-sky-300 dark:hover:text-sky-200 underline underline-offset-4">
          Register
        </Link>
        {' '}
        for an account you plan to revisit.
      </p>
    </div>
  );
}
