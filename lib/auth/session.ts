import { createHash, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { redis } from '@/lib/redis/client';
import { prisma } from '@/lib/db';
import type { UserRole, UserStatus } from '@prisma/client';

export const SESSION_COOKIE = 'astro_session';
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export type AuthUser = {
  id: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  emailVerifiedAt: Date | null;
};

function digest(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export async function createSession(userId: string): Promise<string> {
  const token = randomBytes(32).toString('base64url');
  const key = `auth:session:${digest(token)}`;
  await redis.set(key, userId, 'EX', SESSION_TTL_SECONDS, 'NX');
  return token;
}

export async function destroySession(token: string): Promise<void> {
  await redis.del(`auth:session:${digest(token)}`);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token || token.length > 256) return null;

  const userId = await redis.get(`auth:session:${digest(token)}`);
  if (!userId) return null;

  // Read role/status from the database on every request; never trust cookie/session role claims.
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, role: true, status: true, emailVerifiedAt: true },
  });

  if (!user || user.status !== 'ACTIVE') {
    await destroySession(token);
    return null;
  }
  return user;
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === 'true' || process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  };
}
