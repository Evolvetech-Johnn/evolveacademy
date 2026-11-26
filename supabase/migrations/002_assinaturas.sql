-- Assinaturas (Asaas). Rode no SQL editor do Supabase ANTES de publicar esta versão do código.
-- Idempotente: pode ser executado mais de uma vez.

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
