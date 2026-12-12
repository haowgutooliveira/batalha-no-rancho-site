-- Leads do seletor de reserva do site (Batalha no Rancho).
-- O site usa a chave pública (anon): ela só pode INSERIR. A leitura é pelo painel do Supabase.

create table public.leads (
  id               bigint generated always as identity primary key,
  nome             text        not null check (char_length(nome) between 2 and 80),
  whatsapp         text        not null check (whatsapp ~ '^[0-9]{10,11}$'),
  dia              date        not null,
  pessoas          int         not null check (pessoas between 2 and 10),
  tem_menor        boolean     not null default false,
  idades           text        check (idades is null or char_length(idades) <= 100),
  origem           text        check (origem is null or origem in ('casal', 'turma', 'familia')),
  mensagem         text        not null check (char_length(mensagem) <= 1000),
  utm_source       text        check (char_length(utm_source) <= 200),
  utm_medium       text        check (char_length(utm_medium) <= 200),
  utm_campaign     text        check (char_length(utm_campaign) <= 200),
  utm_content      text        check (char_length(utm_content) <= 200),
  utm_term         text        check (char_length(utm_term) <= 200),
  fbclid           text        check (char_length(fbclid) <= 200),
  pagina           text        check (char_length(pagina) <= 200),
  consentimento_em timestamptz not null,
  criado_em        timestamptz not null default now()
);

alter table public.leads enable row level security;

revoke all on public.leads from anon, authenticated;
grant insert on public.leads to anon;

create policy "anon pode inserir leads"
  on public.leads
  for insert
  to anon
  with check (true);

-- Usada pelo workflow semanal para o projeto não ser pausado por inatividade.
create or replace function public.ping()
returns timestamptz
language sql
security invoker
set search_path = ''
as $$ select now(); $$;

revoke all on function public.ping() from public, authenticated;
grant execute on function public.ping() to anon;
