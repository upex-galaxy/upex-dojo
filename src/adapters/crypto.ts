import type { AuthSessionUser } from '@platform/contracts/users';
import bcrypt from 'bcryptjs';
import { jwtVerify, SignJWT } from 'jose';

export const ACCESS_TOKEN_TTL_SECONDS = 86400;

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, passwordHash: string): Promise<boolean> {
  return bcrypt.compare(password, passwordHash);
}

function getSecretBytes(): Uint8Array {
  return new TextEncoder().encode(process.env.NEXTAUTH_SECRET);
}

export async function signAccessToken(user: AuthSessionUser): Promise<string> {
  return new SignJWT({
    id: user.id,
    email: user.email,
    name: user.name,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TOKEN_TTL_SECONDS}s`)
    .sign(getSecretBytes());
}

export async function verifyAccessToken(token: string): Promise<string | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretBytes());
    return typeof payload.id === 'string' ? payload.id : null;
  }
  catch {
    return null;
  }
}
