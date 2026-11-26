-- Recuperação de senha. Rode no SQL editor do Supabase ANTES de publicar esta versão. Idempotente.
-- Guarda só o hash (sha256) do token: quem ler o banco não consegue usar o link.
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
