import { cache } from 'react';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { supabase } from './supabase';
import type { UserRole } from './types';

export { getDummyHash, hashPassword, MIN_PASSWORD, passwordProblem, verifyPassword } from './password';

// Autenticação própria: e-mail + senha (scrypt) e cookie de sessão assinado com HMAC.
// - A senha nunca é guardada em texto: coluna users.password = "scrypt$N$r$p$salt$hash".
// - O cookie leva {id, fp, exp}; "fp" é uma impressão do hash da senha. Trocar a senha invalida
//   todas as sessões antigas, e o papel (role) é sempre lido do banco, nunca do cookie.
// - Fecha por padrão: sem AUTH_SECRET (32+ caracteres) ninguém entra.
// ponytail: o limite de tentativas vive em memória (por instância serverless) — serve como freio
// básico; trocar por contador em banco/Redis quando houver tráfego real.

export const SESSION_COOKIE = process.env.NODE_ENV === 'production' ? '__Host-session' : 'session';
const SESSION_SECONDS = 60 * 60 * 12;

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export const isStaff = (role: UserRole) => role === 'owner' || role === 'professor';

export function authConfigured(): boolean {
  return (process.env.AUTH_SECRET ?? '').length >= 32;
}

// ---------- limite de tentativas ----------
// Contador no banco (tabela rate_limits, função rate_limit_hit): vale para todas as instâncias
// serverless. A chave é guardada só como hash. Se o banco falhar (ou a migração 004 ainda não
// rodou), cai num contador em memória: o freio nunca vira porta aberta nem derruba o login.

const WINDOW_SECONDS = 15 * 60;
const MAX_ATTEMPTS = 6;
const memory = new Map<string, { count: number; first: number }>();

const hashKey = (key: string) => createHash('sha256').update(key).digest('hex');

function memoryBlocked(key: string): boolean {
  const entry = memory.get(key);
  if (!entry) return false;
  if (Date.now() - entry.first > WINDOW_SECONDS * 1000) {
    memory.delete(key);
    return false;
  }
  return entry.count >= MAX_ATTEMPTS;
}

function memoryRecord(key: string): void {
  if (memory.size > 5000) memory.clear(); // teto de memória
  const entry = memory.get(key);
  if (!entry || Date.now() - entry.first > WINDOW_SECONDS * 1000) memory.set(key, { count: 1, first: Date.now() });
  else entry.count += 1;
}

export async function tooManyAttempts(key: string): Promise<boolean> {
  if (memoryBlocked(key)) return true;
  const { data, error } = await supabase
    .from('rate_limits')
    .select('count, first_at')
    .eq('key', hashKey(key))
    .maybeSingle<{ count: number; first_at: string }>();
  if (error || !data) return false;
  return Date.now() - new Date(data.first_at).getTime() <= WINDOW_SECONDS * 1000 && data.count >= MAX_ATTEMPTS;
}

export async function recordFailure(key: string): Promise<void> {
  const { error } = await supabase.rpc('rate_limit_hit', { p_key: hashKey(key), p_window_seconds: WINDOW_SECONDS });
  if (error) memoryRecord(key);
}

export async function clearFailures(key: string): Promise<void> {
  memory.delete(key);
  await supabase.from('rate_limits').delete().eq('key', hashKey(key));
}

export async function anyBlocked(keys: string[]): Promise<boolean> {
  return (await Promise.all(keys.map(tooManyAttempts))).some(Boolean);
}
export const recordAll = async (keys: string[]) => void (await Promise.all(keys.map(recordFailure)));
export const clearAll = async (keys: string[]) => void (await Promise.all(keys.map(clearFailures)));

export async function clientIp(): Promise<string> {
  const h = await headers();
  return (h.get('x-forwarded-for') ?? '').split(',')[0].trim() || h.get('x-real-ip') || 'desconhecido';
}

// ---------- sessão ----------

const fingerprint = (passwordHash: string) => createHash('sha256').update(passwordHash).digest('base64url').slice(0, 16);
const b64 = (value: string) => Buffer.from(value).toString('base64url');
const mac = (payload: string) => createHmac('sha256', process.env.AUTH_SECRET as string).update(payload).digest('base64url');

function makeToken(user: { id: string; password: string }): string {
  const payload = b64(JSON.stringify({ id: user.id, fp: fingerprint(user.password), exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }));
  return `${payload}.${mac(payload)}`;
}

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

export async function startSession(user: { id: string; password: string }): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, makeToken(user), { ...cookieOptions, maxAge: SESSION_SECONDS });
}

// Não usar cookies().delete(): um cookie __Host- só é sobrescrito se a resposta também levar
// Secure, e o delete() não envia esse atributo (o logout parecia funcionar e a sessão continuava).
export async function endSession(): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, '', { ...cookieOptions, maxAge: 0 });
}

// cache(): uma única ida ao banco por requisição, mesmo que layout, página e action perguntem.
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  if (!authConfigured()) return null;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;
  const expected = Buffer.from(mac(payload));
  const received = Buffer.from(signature);
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) return null;

  let data: { id?: string; fp?: string; exp?: number };
  try {
    data = JSON.parse(Buffer.from(payload, 'base64url').toString());
  } catch {
    return null;
  }
  if (!data.id || !data.fp || !Number.isInteger(data.exp) || (data.exp as number) < Date.now() / 1000) return null;

  const { data: user } = await supabase
    .from('users')
    .select('id, email, name, role, password')
    .eq('id', data.id)
    .maybeSingle<SessionUser & { password: string }>();
  if (!user || fingerprint(user.password) !== data.fp) return null;
  return { id: user.id, email: user.email, name: user.name, role: user.role };
});

export async function requireUser(next = '/meus-cursos'): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  return user;
}

/** Só professor/dono. Aluno logado vai para a área dele; visitante vai para o login. */
export async function requireStaff(): Promise<SessionUser> {
  const user = await requireUser('/dashboard');
  if (!isStaff(user.role)) redirect('/meus-cursos');
  return user;
}

/** Só o dono (superadmin): gestão de professores e de qualquer conta. Professor vai para o painel dele. */
export async function requireOwner(): Promise<SessionUser> {
  const user = await requireStaff();
  if (user.role !== 'owner') redirect('/dashboard');
  return user;
}

/** Destino seguro depois do login: só caminho interno (nada de //host ou /\host). */
export function safeNext(value: unknown, fallback: string): string {
  const next = typeof value === 'string' ? value : '';
  return /^\/(?![/\\])/.test(next) && !next.startsWith('/login') ? next : fallback;
}
