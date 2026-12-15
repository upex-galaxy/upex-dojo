import type { PublicUserDto } from '@platform/contracts/users';
import {
  ACCESS_TOKEN_TTL_SECONDS,
  hashPassword,
  signAccessToken,
  verifyPassword,
} from '@adapters/crypto';
import { createUser, findUserByEmail, findUserByEmailForLogin, findUserById } from '@adapters/users';
import { loginSchema, registerSchema } from './schemas';

export type LoginResult
  = | { ok: true, access_token: string, token_type: 'Bearer', expires_in: number }
    | { ok: false, status: 400 | 401, error: string };

export type RegisterResult
  = | { ok: true, status: 201, message: string, user: PublicUserDto }
    | { ok: false, status: 400 | 409, error: string, details?: unknown };

export async function authenticateForToken(body: unknown): Promise<LoginResult> {
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return { ok: false, status: 400, error: 'Invalid email or password format' };
  }

  const user = await findUserByEmailForLogin(parsed.data.email);
  if (!user) {
    return { ok: false, status: 401, error: 'Invalid credentials' };
  }

  const matches = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!matches) {
    return { ok: false, status: 401, error: 'Invalid credentials' };
  }

  const accessToken = await signAccessToken({
    id: user.id,
    email: user.email,
    name: user.name,
  });

  return {
    ok: true,
    access_token: accessToken,
    token_type: 'Bearer',
    expires_in: ACCESS_TOKEN_TTL_SECONDS,
  };
}

export async function registerAccount(body: unknown): Promise<RegisterResult> {
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      error: 'Validation failed',
      details: parsed.error.flatten(),
    };
  }

  const existing = await findUserByEmail(parsed.data.email);
  if (existing) {
    return { ok: false, status: 409, error: 'User already exists' };
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const newUser = await createUser({
    email: parsed.data.email,
    passwordHash,
    name: parsed.data.name,
  });

  return {
    ok: true,
    status: 201,
    message: 'User created successfully',
    user: newUser,
  };
}

export async function getUserProfile(userId: string): Promise<PublicUserDto | null> {
  return findUserById(userId);
}
