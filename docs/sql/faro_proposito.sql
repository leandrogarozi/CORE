-- Mapa de Propósito: um documento por linha, no mesmo formato do painel (coleção + id + dados).
-- Campo novo no caderno não pede mudança de banco.
create table if not exists public.proposito_docs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  colecao text not null check (colecao in ('meta','identidade','fichas','perguntas','pistas','ganhos','gratidao','leituras','historico','diario')),
  doc_id text not null check (char_length(doc_id) between 1 and 80),
  dados jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, colecao, doc_id)
);
alter table public.proposito_docs enable row level security;
create policy "proposito_docs do dono" on public.proposito_docs
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update on public.proposito_docs to authenticated, service_role;
