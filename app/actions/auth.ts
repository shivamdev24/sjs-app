'use server';

import 'server-only';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { createSession, destroySession, SESSION_COOKIE, sessionCookieOptions, getCurrentUser } from '@/lib/auth/session';
import { enforceRateLimit } from '@/lib/auth/rate-limit';
import { loginSchema, registerSchema } from '@/lib/validation/auth';

/** Shape suitable for React's useActionState(). Never return hashes or session tokens. */
export type AuthActionState = {
  ok: boolean;
  message: string;
  fieldErrors?: { email?: string[]; password?: string[] };
};

const initialError: AuthActionState = { ok: false, message: 'Please check the submitted details.' };

function readCredentials(formData: FormData) {
  return {
    email: formData.get('email'),
    password: formData.get('password'),
  };
}

/** Public action: new accounts always receive USER role; never accept a role from the form. */
export async function registerAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = registerSchema.safeParse(readCredentials(formData));
  if (!parsed.success) {
    return {
      ...initialError,
      fieldErrors: parsed.error.flatten().fieldErrors as AuthActionState['fieldErrors'],
    };
  }

  try {
    const limit = await enforceRateLimit(`register:${parsed.data.email}`, 5, 15 * 60);
    if (!limit.allowed) return { ok: false, message: 'Too many attempts. Try again later.' };

    const rounds = Number(process.env.BCRYPT_ROUNDS ?? 12);
    const passwordHash = await bcrypt.hash(parsed.data.password, Math.min(14, Math.max(10, rounds)));
    const user = await prisma.user.create({
      data: { email: parsed.data.email, passwordHash, role: 'USER', status: 'ACTIVE' },
      select: { id: true },
    });

    const token = await createSession(user.id);
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, sessionCookieOptions());
    return { ok: true, message: 'Account created successfully.' };
  } catch (error) {
    // A unique-constraint collision can occur if two registrations race.
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
      return { ok: false, message: 'Unable to register with those details.' };
    }
    console.error('Registration action failed');
    return { ok: false, message: 'Unable to complete registration right now.' };
  }
}

/** Public action: identical error for unknown email, wrong password, and inactive accounts. */
export async function loginAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse(readCredentials(formData));
  if (!parsed.success) {
    return {
      ok: false,
      message: 'Invalid email or password.',
      fieldErrors: parsed.error.flatten().fieldErrors as AuthActionState['fieldErrors'],
    };
  }

  try {
    const limit = await enforceRateLimit(`login:${parsed.data.email}`, 10, 15 * 60);
    if (!limit.allowed) return { ok: false, message: 'Too many attempts. Try again later.' };

    const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
    const validPassword = user
      ? await bcrypt.compare(parsed.data.password, user.passwordHash)
      : false;

    if (!user || !validPassword || user.status !== 'ACTIVE') {
      return { ok: false, message: 'Invalid email or password.' };
    }

    // Rotate session on successful login. Remove any existing session cookie first.
    const cookieStore = await cookies();
    const oldToken = cookieStore.get(SESSION_COOKIE)?.value;
    if (oldToken) await destroySession(oldToken);
    const token = await createSession(user.id);
    cookieStore.set(SESSION_COOKIE, token, sessionCookieOptions());
    return { ok: true, message: 'Signed in successfully.' };
  } catch {
    console.error('Login action failed');
    return { ok: false, message: 'Unable to sign in right now.' };
  }
}

/** Authenticated action: revoke the server-side session before clearing its cookie. */
export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) await destroySession(token);
  cookieStore.delete(SESSION_COOKIE);
}

/** Example protected action pattern. Each business action must make its own authorization decision. */
export async function getMyAccountAction() {
  const user = await getCurrentUser();
  if (!user) return { ok: false as const, error: 'Unauthenticated' };
  return {
    ok: true as const,
    user: { id: user.id, email: user.email, role: user.role, status: user.status },
  };
}
