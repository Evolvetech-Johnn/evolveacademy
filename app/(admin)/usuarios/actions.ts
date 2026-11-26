'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { hashPassword, passwordProblem, requireOwner } from '@/lib/auth';
import type { UserRole } from '@/lib/types';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ROLES: UserRole[] = ['owner', 'professor', 'student'];

// Toda action é um endpoint POST público: cada uma repete requireOwner(), esconder o botão não protege.
// Regras de segurança: o dono não mexe no próprio papel nem se exclui, e nunca sobra a plataforma sem um dono.

async function target(formData: FormData) {
  const id = String(formData.get('usuario') ?? '');
  if (!UUID.test(id)) redirect('/usuarios?erro=dados');
  const { data } = await supabase.from('users').select('id, role, email').eq('id', id).maybeSingle<{ id: string; role: UserRole; email: string }>();
  if (!data) redirect('/usuarios?erro=dados');
  return data;
}

async function otherOwners(excludeId: string): Promise<number> {
  const { count } = await supabase.from('users').select('id', { count: 'exact', head: true }).eq('role', 'owner').neq('id', excludeId);
  return count ?? 0;
}

export async function criarUsuario(formData: FormData) {
  const owner = await requireOwner();
  const name = String(formData.get('nome') ?? '').trim().slice(0, 120);
  const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 254);
  const senha = String(formData.get('senha') ?? '');
  const role = String(formData.get('papel') ?? '') as UserRole;

  if (!name || !EMAIL.test(email) || !ROLES.includes(role)) redirect('/usuarios?erro=dados');
  if (passwordProblem(senha)) redirect('/usuarios?erro=senha');

  const { error } = await supabase.from('users').insert({ name, email, role, password: await hashPassword(senha), email_verified_at: new Date().toISOString() });
  if (error) redirect(`/usuarios?erro=${error.code === '23505' ? 'existe' : 'indisponivel'}`);
  log('info', 'usuarios.criado', { por: owner.id, papel: role });
  revalidatePath('/usuarios');
  redirect('/usuarios?ok=criado');
}

export async function alterarPapel(formData: FormData) {
  const owner = await requireOwner();
  const alvo = await target(formData);
  const role = String(formData.get('papel') ?? '') as UserRole;
  if (!ROLES.includes(role)) redirect('/usuarios?erro=dados');
  if (alvo.id === owner.id) redirect('/usuarios?erro=proprio');
  if (alvo.role === 'owner' && role !== 'owner' && (await otherOwners(alvo.id)) === 0) redirect('/usuarios?erro=ultimo');

  const { error } = await supabase.from('users').update({ role }).eq('id', alvo.id);
  if (error) redirect('/usuarios?erro=indisponivel');
  // o papel é lido do banco a cada requisição: vale já na próxima página do usuário
  log('info', 'usuarios.papel', { por: owner.id, alvo: alvo.id, de: alvo.role, para: role });
  revalidatePath('/usuarios');
  redirect('/usuarios?ok=papel');
}

export async function redefinirSenha(formData: FormData) {
  const owner = await requireOwner();
  const alvo = await target(formData);
  const senha = String(formData.get('senha') ?? '');
  if (alvo.id === owner.id) redirect('/usuarios?erro=proprio'); // a própria senha: /conta
  if (passwordProblem(senha)) redirect('/usuarios?erro=senha');

  // trocar o hash derruba todas as sessões abertas dessa conta
  const { error } = await supabase.from('users').update({ password: await hashPassword(senha), email_verified_at: new Date().toISOString() }).eq('id', alvo.id);
  if (error) redirect('/usuarios?erro=indisponivel');
  log('warn', 'usuarios.senha_redefinida', { por: owner.id, alvo: alvo.id });
  redirect('/usuarios?ok=senha');
}

export async function excluirUsuario(formData: FormData) {
  const owner = await requireOwner();
  const alvo = await target(formData);
  if (formData.get('confirmar') !== 'sim') redirect('/usuarios?erro=confirmar');
  if (alvo.id === owner.id) redirect('/usuarios?erro=proprio');
  if (alvo.role === 'owner' && (await otherOwners(alvo.id)) === 0) redirect('/usuarios?erro=ultimo');

  // matrículas e assinaturas saem junto (on delete cascade); a sessão dele deixa de valer na hora
  const { error } = await supabase.from('users').delete().eq('id', alvo.id);
  if (error) redirect('/usuarios?erro=indisponivel');
  log('warn', 'usuarios.excluido', { por: owner.id, alvo: alvo.id, papel: alvo.role });
  revalidatePath('/usuarios');
  redirect('/usuarios?ok=excluido');
}
