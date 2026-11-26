-- Limite de tentativas no banco + confirmação de e-mail no cadastro.
-- Rode no SQL editor do Supabase ANTES de publicar esta versão. Seguro para rodar mais de uma vez.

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
