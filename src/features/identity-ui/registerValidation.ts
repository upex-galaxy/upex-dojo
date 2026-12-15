import { z } from 'zod';

const emailSchema = z.string().email('Invalid email address');

export interface RegisterFormValues {
  name: string
  email: string
  password: string
  confirmPassword: string
}

interface RegisterApiErrorDetails {
  formErrors?: unknown
  fieldErrors?: Record<string, unknown>
}

interface RegisterApiErrorPayload {
  error?: unknown
  details?: RegisterApiErrorDetails
}

function collectStringMessages(value: unknown, target: string[]): void {
  if (!Array.isArray(value)) {
    return;
  }

  for (const item of value) {
    if (typeof item === 'string') {
      const trimmed = item.trim();
      if (trimmed.length > 0 && !target.includes(trimmed)) {
        target.push(trimmed);
      }
    }
  }
}

export function validateRegisterForm(values: RegisterFormValues): string | null {
  const trimmedName = values.name.trim();
  if (trimmedName.length < 2) {
    return 'Name must be at least 2 characters';
  }

  if (trimmedName.length > 100) {
    return 'Name must be at most 100 characters';
  }

  const trimmedEmail = values.email.trim();
  if (trimmedEmail.length > 255) {
    return 'Email must be at most 255 characters';
  }

  if (!emailSchema.safeParse(trimmedEmail).success) {
    return 'Invalid email address';
  }

  if (values.password !== values.confirmPassword) {
    return 'Passwords do not match';
  }

  if (values.password.length < 6) {
    return 'Password must be at least 6 characters';
  }

  return null;
}

export function extractRegisterApiError(
  payload: unknown,
  fallback = 'Registration failed',
): string {
  if (!payload || typeof payload !== 'object') {
    return fallback;
  }

  const { error, details } = payload as RegisterApiErrorPayload;
  const messages: string[] = [];

  if (details && typeof details === 'object') {
    if (details.fieldErrors && typeof details.fieldErrors === 'object') {
      for (const fieldMessages of Object.values(details.fieldErrors)) {
        collectStringMessages(fieldMessages, messages);
      }
    }

    collectStringMessages(details.formErrors, messages);
  }

  if (messages.length > 0) {
    return messages.join('. ');
  }

  if (typeof error === 'string' && error.trim().length > 0) {
    return error.trim();
  }

  return fallback;
}
