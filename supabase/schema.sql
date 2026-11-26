-- Evolveacademy schema (Supabase / Postgres)
-- Run this in the Supabase SQL editor (or via `supabase db push`) before seeding.

create extension if not exists pgcrypto;

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password text not null, -- hash scrypt ("scrypt$N$r$p$salt$hash"), nunca a senha em texto
  name text not null,
  role text not null default 'student' check (role in ('owner', 'professor', 'student')),
  avatar text,
  created_at timestamptz not null default now()
);

create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  price numeric,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references courses(id) on delete cascade,
  position int not null,
  title text not null,
  created_at timestamptz not null default now()
);

create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references courses(id) on delete cascade,
  module_id uuid not null references modules(id) on delete cascade,
  position int not null,
  slug text not null unique,
  title text not null,
  objetivo text not null,
  conceito text not null,
  aprofundamento text not null,
  exemplo_pratico text not null,
  contraexemplo text not null,
  erro_comum text not null,
  exercicio text not null,
  para_ir_alem text not null,
  is_free_preview boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  course_id uuid not null references courses(id) on delete cascade,
  status text not null default 'active' check (status in ('active', 'cancelled')),
  enrolled_at timestamptz not null default now(),
  unique (user_id, course_id)
);

-- All access goes through the server using the service role key, which bypasses RLS.
-- Enabling RLS with no policies locks these tables down from the anon/public key by default.
alter table users enable row level security;
alter table courses enable row level security;
alter table modules enable row level security;
alter table lessons enable row level security;
alter table enrollments enable row level security;

-- ===== Assinaturas (mesmo conteúdo de supabase/migrations/002_assinaturas.sql) =====
-- Acesso com prazo: null = sem expiração (liberação manual pelo professor);
-- com data = acesso vale até ela (período pago + tolerância), mantido pelo webhook de pagamento.
alter table enrollments add column if not exists access_until timestamptz;

create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  course_id uuid not null references courses(id) on delete cascade,
  asaas_customer_id text,
  asaas_subscription_id text unique,
  status text not null default 'pending' check (status in ('pending', 'active', 'past_due', 'cancelled')),
  value numeric not null check (value > 0),
  invoice_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, course_id)
);

create index if not exists subscriptions_status_idx on subscriptions (status);

-- Mesmo padrão das demais tabelas: só o servidor (service role) acessa.
alter table subscriptions enable row level security;

-- Recuperação de senha (migração 003): só o hash do token fica guardado.
create table if not exists password_resets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists password_resets_user_idx on password_resets (user_id);
alter table password_resets enable row level security;

-- Migração 004: limite de tentativas no banco e confirmação de e-mail (ver supabase/migrations/004_ratelimit_e_verificacao_email.sql)
-- 1) Limite de tentativas (vale para todas as instâncias do servidor). A chave é guardada como hash.
create table if not exists rate_limits (
  key text primary key,
  count int not null,
  first_at timestamptz not null default now()
);
alter table rate_limits enable row level security;

create or replace function rate_limit_hit(p_key text, p_window_seconds int)
returns int
language plpgsql
as $$
declare
  v int;
begin
  -- limpeza ocasional de chaves antigas
  if random() < 0.02 then
    delete from rate_limits where first_at < now() - interval '1 day';
  end if;

  insert into rate_limits as r (key, count, first_at)
  values (p_key, 1, now())
  on conflict (key) do update set
    count = case when r.first_at < now() - make_interval(secs => p_window_seconds) then 1 else r.count + 1 end,
    first_at = case when r.first_at < now() - make_interval(secs => p_window_seconds) then now() else r.first_at end
  returning r.count into v;
  return v;
end;
$$;

-- só o servidor (service role) chama a função
revoke all on function rate_limit_hit(text, int) from public, anon, authenticated;

-- 2) Confirmação de e-mail. Contas que já existem ficam confirmadas (o bloco roda só na 1ª vez).
do $$
begin
  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'users' and column_name = 'email_verified_at'
  ) then
    alter table users add column email_verified_at timestamptz;
    update users set email_verified_at = now();
  end if;
end $$;

create table if not exists email_verifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists email_verifications_user_idx on email_verifications (user_id);
alter table email_verifications enable row level security;
