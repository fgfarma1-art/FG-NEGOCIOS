-- Rode no SQL Editor do Supabase. RLS ligado e SEM policies:
-- só o servidor (service_role) acessa. O navegador nunca toca no banco.

create table if not exists public.orders (
  id uuid primary key,
  code text unique not null,
  created_at timestamptz not null default now(),
  status text not null default 'novo',
  data jsonb not null
);
alter table public.orders enable row level security;
create index if not exists orders_created_idx on public.orders (created_at desc);

create table if not exists public.integration_tokens (
  provider text primary key,
  access_token text not null,
  refresh_token text not null,
  expires_at timestamptz not null
);
alter table public.integration_tokens enable row level security;
