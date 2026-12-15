import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { registerSchema } from '@features/identity';
import {
  extractRegisterApiError,
  validateRegisterForm,
} from '@features/identity-ui';
import { describe, expect, it } from 'bun:test';

const validValues = {
  name: 'Luke Skywalker',
  email: 'luke@upexgalaxy.com',
  password: 'password123',
  confirmPassword: 'password123',
};

describe('validateRegisterForm', () => {
  it('returns null for valid registration inputs', () => {
    expect(validateRegisterForm(validValues)).toBeNull();
  });

  it('rejects a 1-character name with a specific message (OB-521)', () => {
    expect(validateRegisterForm({ ...validValues, name: 'A' })).toBe(
      'Name must be at least 2 characters',
    );
    expect(validateRegisterForm({ ...validValues, name: ' A ' })).toBe(
      'Name must be at least 2 characters',
    );
    expect(validateRegisterForm({ ...validValues, name: '   ' })).toBe(
      'Name must be at least 2 characters',
    );
  });

  it('accepts a 100-character name', () => {
    const maxName = 'a'.repeat(100);
    expect(validateRegisterForm({ ...validValues, name: maxName })).toBeNull();
  });

  it('rejects a name longer than 100 characters (OB-717)', () => {
    const longName = 'a'.repeat(101);
    expect(validateRegisterForm({ ...validValues, name: longName })).toBe(
      'Name must be at most 100 characters',
    );
  });

  it('rejects an email longer than 255 characters (OB-717)', () => {
    const longEmail = `${'a'.repeat(244)}@example.com`;
    expect(longEmail.length).toBe(256);
    expect(validateRegisterForm({ ...validValues, email: longEmail })).toBe(
      'Email must be at most 255 characters',
    );
  });

  it('rejects invalid email formats with a specific message (OB-522)', () => {
    for (const email of ['test@', 'user@invalid', 'not-an-email', '']) {
      expect(validateRegisterForm({ ...validValues, email })).toBe(
        'Invalid email address',
      );
    }
  });

  it('rejects mismatched passwords', () => {
    expect(
      validateRegisterForm({ ...validValues, confirmPassword: 'different123' }),
    ).toBe('Passwords do not match');
  });

  it('rejects passwords shorter than 6 characters', () => {
    expect(
      validateRegisterForm({
        ...validValues,
        password: '12345',
        confirmPassword: '12345',
      }),
    ).toBe('Password must be at least 6 characters');
  });
});

describe('registerSchema', () => {
  const validPayload = {
    name: validValues.name,
    email: validValues.email,
    password: validValues.password,
  };

  it('trims name and email and accepts a 100-character name', () => {
    const maxName = 'a'.repeat(100);
    const parsed = registerSchema.safeParse({
      ...validPayload,
      name: `  ${maxName}  `,
      email: `  ${validPayload.email}  `,
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.name).toBe(maxName);
      expect(parsed.data.email).toBe(validPayload.email);
    }
  });

  it('rejects a name longer than 100 characters with a validation message (OB-717)', () => {
    const parsed = registerSchema.safeParse({
      ...validPayload,
      name: 'a'.repeat(101),
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.flatten().fieldErrors.name).toContain(
        'Name must be at most 100 characters',
      );
    }
  });

  it('rejects an email longer than 255 characters with a validation message (OB-717)', () => {
    const longEmail = `${'a'.repeat(244)}@example.com`;
    expect(longEmail.length).toBe(256);

    const parsed = registerSchema.safeParse({
      ...validPayload,
      email: longEmail,
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.flatten().fieldErrors.email).toContain(
        'Email must be at most 255 characters',
      );
    }
  });
});

describe('extractRegisterApiError', () => {
  it('extracts field error messages from 400 validation details instead of generic error', () => {
    expect(
      extractRegisterApiError({
        error: 'Validation failed',
        details: {
          formErrors: [],
          fieldErrors: {
            name: ['Name must be at least 2 characters'],
          },
        },
      }),
    ).toBe('Name must be at least 2 characters');

    expect(
      extractRegisterApiError({
        error: 'Validation failed',
        details: {
          formErrors: [],
          fieldErrors: {
            email: ['Invalid email address'],
          },
        },
      }),
    ).toBe('Invalid email address');
  });

  it('joins multiple field and form errors while deduplicating messages', () => {
    expect(
      extractRegisterApiError({
        error: 'Validation failed',
        details: {
          formErrors: ['Unexpected payload issue'],
          fieldErrors: {
            name: ['Name must be at least 2 characters'],
            email: ['Invalid email address', 'Invalid email address'],
          },
        },
      }),
    ).toBe(
      'Name must be at least 2 characters. Invalid email address. Unexpected payload issue',
    );
  });

  it('falls back to top-level error message when details are absent', () => {
    expect(extractRegisterApiError({ error: 'User already exists' })).toBe(
      'User already exists',
    );
  });

  it('falls back to default message for malformed payloads', () => {
    expect(extractRegisterApiError(null)).toBe('Registration failed');
    expect(extractRegisterApiError({})).toBe('Registration failed');
  });
});

describe('RegisterForm contract', () => {
  it('uses noValidate and preserves all expected data-testid attributes', () => {
    const source = readFileSync(
      join(process.cwd(), 'src/features/identity-ui/RegisterForm.tsx'),
      'utf8',
    );

    expect(source).toContain('noValidate');

    const expectedTestIds = [
      'register-page',
      'register-card',
      'register-title',
      'register-error',
      'register-success',
      'register-name-input',
      'register-email-input',
      'register-password-input',
      'register-confirm-password-input',
      'register-submit-button',
      'login-link',
    ];

    for (const testId of expectedTestIds) {
      expect(source).toContain(`data-testid="${testId}"`);
    }
  });
});
