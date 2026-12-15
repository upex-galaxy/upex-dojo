'use client';

import type React from 'react';
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
import { extractRegisterApiError, validateRegisterForm } from './registerValidation';

export function RegisterForm() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSuccess(false);

    const validationError = validateRegisterForm({
      name,
      email,
      password,
      confirmPassword,
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmedName, email: trimmedEmail, password }),
      });

      const data: unknown = await response.json();

      if (!response.ok) {
        setError(extractRegisterApiError(data));
        return;
      }

      setSuccess(true);

      const result = await signIn('credentials', {
        email: trimmedEmail,
        password,
        redirect: false,
      });

      if (result?.error) {
        setTimeout(() => router.push('/login'), 1500);
      }
      else {
        router.push('/dashboard');
        router.refresh();
      }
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
      className="container max-w-md mx-auto px-4 py-10 sm:py-16"
      data-testid="register-page"
    >
      <Card data-testid="register-card">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center" data-testid="register-title">
            Create an account
          </CardTitle>
          <CardDescription className="text-center">
            Join UPEX Obi Wan to practice test automation
          </CardDescription>
        </CardHeader>
        <form
          noValidate
          onSubmit={(event) => {
            void handleSubmit(event);
          }}
        >
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive" role="alert" data-testid="register-error">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {success && (
              <Alert role="status" data-testid="register-success">
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>Account created! Redirecting...</AlertDescription>
              </Alert>
            )}
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={name}
                onChange={event => setName(event.target.value)}
                required
                disabled={isLoading}
                data-testid="register-name-input"
              />
            </div>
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
                data-testid="register-email-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 6 characters"
                value={password}
                onChange={event => setPassword(event.target.value)}
                required
                disabled={isLoading}
                data-testid="register-password-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={event => setConfirmPassword(event.target.value)}
                required
                disabled={isLoading}
                data-testid="register-confirm-password-input"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || success}
              data-testid="register-submit-button"
            >
              {isLoading
                ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                      Creating account...
                    </>
                  )
                : (
                    'Create account'
                  )}
            </Button>
            <p className="text-sm text-muted-foreground text-center">
              Already have an account?
              {' '}
              <Link
                href="/login"
                className="text-sky-700 hover:text-sky-600 dark:text-sky-300 dark:hover:text-sky-200 underline-offset-4 hover:underline"
                data-testid="login-link"
              >
                Sign in
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </section>
  );
}
