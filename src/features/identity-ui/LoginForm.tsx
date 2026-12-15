'use client';

import type React from 'react';
import { resolveSafeDashboardRedirect } from '@platform/safe-redirect';
import { AlertCircle, Loader2 } from 'lucide-react';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PracticeLogin } from './PracticeLogin';

export interface LoginFormProps {
  practiceLoginEnabled: boolean
}

export function LoginForm({ practiceLoginEnabled }: LoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = resolveSafeDashboardRedirect(searchParams.get('callbackUrl'));

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Invalid email or password');
        return;
      }

      try {
        await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
      }
      catch {
        // Keep UI sign-in flow resilient if bearer token fetch fails
      }

      router.push(callbackUrl);
      router.refresh();
    }
    catch {
      setError('An error occurred. Please try again.');
    }
    finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      className="container max-w-md mx-auto px-4 py-10 sm:py-16 space-y-5"
      data-testid="login-page"
    >
      <PracticeLogin enabled={practiceLoginEnabled} callbackUrl={callbackUrl} />

      <Card data-testid="login-card">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center" data-testid="login-title">
            Sign in to your board
          </CardTitle>
          <CardDescription className="text-center">
            Use your UPEX Obi Wan account credentials
          </CardDescription>
        </CardHeader>
        <form onSubmit={(event) => {
          void handleSubmit(event);
        }}
        >
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive" role="alert" data-testid="login-error">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={event => setEmail(event.target.value)}
                required
                disabled={isLoading}
                data-testid="login-email-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={event => setPassword(event.target.value)}
                required
                disabled={isLoading}
                data-testid="login-password-input"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
              data-testid="login-submit-button"
            >
              {isLoading
                ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                      Signing in...
                    </>
                  )
                : (
                    'Sign in'
                  )}
            </Button>
            <p className="text-sm text-muted-foreground text-center">
              Don&apos;t have an account?
              {' '}
              <Link
                href="/register"
                className="text-sky-700 hover:text-sky-600 dark:text-sky-300 dark:hover:text-sky-200 underline-offset-4 hover:underline"
                data-testid="register-link"
              >
                Create one
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </section>
  );
}
