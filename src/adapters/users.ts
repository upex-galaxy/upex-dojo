import type { PublicUserDto } from '@platform/contracts/users';
import { eq } from 'drizzle-orm';
import { db, users } from '@/db';

export interface LoginUserRecord {
  id: string
  email: string
  name: string
  passwordHash: string
}

export interface CreateUserInput {
  email: string
  passwordHash: string
  name: string
}

export async function findUserByEmailForLogin(email: string): Promise<LoginUserRecord | null> {
  const user = await db.query.users.findFirst({
    where: eq(users.email, email),
    columns: {
      id: true,
      email: true,
      name: true,
      passwordHash: true,
    },
  });
  return user ?? null;
}

export async function findUserByEmail(email: string): Promise<PublicUserDto | null> {
  const user = await db.query.users.findFirst({
    where: eq(users.email, email),
    columns: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      updatedAt: true,
    },
  });
  return user ?? null;
}

export async function findUserById(userId: string): Promise<PublicUserDto | null> {
  const user = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      updatedAt: true,
    },
  });
  return user ?? null;
}

export async function createUser(input: CreateUserInput): Promise<PublicUserDto> {
  const [created] = await db
    .insert(users)
    .values({
      email: input.email,
      passwordHash: input.passwordHash,
      name: input.name,
    })
    .returning({
      id: users.id,
      email: users.email,
      name: users.name,
      createdAt: users.createdAt,
    });

  return created;
}
