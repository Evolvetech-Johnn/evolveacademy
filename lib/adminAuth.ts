import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// Gate do painel administrativo: uma senha única (ADMIN_PASSWORD) e um cookie de sessão
// assinado com HMAC (ADMIN_SESSION_SECRET), sem estado no servidor. Fecha por padrão: sem as
// duas variáveis configuradas, ninguém entra. Toda página e API do painel chama isAdmin()/
// requireAdmin() no servidor — esconder o link não protege nada (aula 5.1).
// ponytail: sem limite de tentativas (só atraso fixo na falha) — contadores em memória não
// funcionam em serverless; trocar por rate limit em banco (aula 5.7) ou por login real.

export const ADMIN_COOKIE = process.env.NODE_ENV === 'production' ? '__Host-admin' : 'admin';
const SESSION_SECONDS = 60 * 60 * 8;

export function adminConfigured(): boolean {
  return (process.env.ADMIN_PASSWORD ?? '').length >= 16 && (process.env.ADMIN_SESSION_SECRET ?? '').length >= 32;
}

const digest = (value: string) => createHash('sha256').update(value).digest();

export function passwordMatches(input: string): boolean {
  if (!adminConfigured()) return false;
  // compara os hashes (tamanho fixo) em tempo constante
  return timingSafeEqual(digest(input), digest(process.env.ADMIN_PASSWORD as string));
}

function sign(exp: number): string {
  return createHmac('sha256', process.env.ADMIN_SESSION_SECRET as string).update(String(exp)).digest('hex');
}

function validToken(token: string | undefined): boolean {
  if (!token || !adminConfigured()) return false;
  const [expRaw, mac] = token.split('.');
  const exp = Number(expRaw);
  if (!Number.isInteger(exp) || !mac || exp < Date.now() / 1000) return false;
  const received = Buffer.from(mac);
  const expected = Buffer.from(sign(exp));
  return received.length === expected.length && timingSafeEqual(received, expected);
}

export async function isAdmin(): Promise<boolean> {
  return validToken((await cookies()).get(ADMIN_COOKIE)?.value);
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect('/admin-login');
}

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

export async function setAdminCookie(): Promise<void> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  (await cookies()).set(ADMIN_COOKIE, `${exp}.${sign(exp)}`, { ...cookieOptions, maxAge: SESSION_SECONDS });
}

// Não usar cookies().delete(): um cookie __Host- só é sobrescrito se a resposta também levar
// Secure, e o delete() não envia esse atributo (o logout parecia funcionar e a sessão continuava).
export async function clearAdminCookie(): Promise<void> {
  (await cookies()).set(ADMIN_COOKIE, '', { ...cookieOptions, maxAge: 0 });
}
