-- ============================================================
--  GAMEVAULT — Schema Supabase
--  Execute no SQL Editor do seu projeto Supabase
-- ============================================================

-- PLATAFORMAS
create table if not exists public.plataformas (
  id              serial primary key,
  nome            varchar(100) not null,
  fabricante      varchar(100),
  ano_lancamento  integer,
  imagem          text,
  ativo           boolean default true,
  created_at      timestamptz default now()
);

-- CATEGORIAS
create table if not exists public.categorias (
  id          serial primary key,
  nome        varchar(100) not null,
  descricao   text,
  ativo       boolean default true,
  created_at  timestamptz default now()
);

-- PRODUTOS
create table if not exists public.produtos (
  id                    serial primary key,
  nome                  varchar(200) not null,
  descricao             text,
  preco                 numeric(10,2) not null default 0,
  preco_promocional     numeric(10,2),
  estoque               integer not null default 0,
  tipo                  varchar(20) default 'jogo' check (tipo in ('jogo','console','acessorio')),
  classificacao_etaria  varchar(10),
  plataforma_id         integer references public.plataformas(id) on delete set null,
  categoria_id          integer references public.categorias(id) on delete set null,
  desenvolvedora        varchar(150),
  distribuidora         varchar(150),
  data_lancamento       date,
  imagem                text,
  destaque              boolean default false,
  ativo                 boolean default true,
  created_at            timestamptz default now(),
  updated_at            timestamptz default now()
);

-- CLIENTES
create table if not exists public.clientes (
  id               serial primary key,
  nome             varchar(150) not null,
  email            varchar(200) not null unique,
  senha_hash       text,
  telefone         varchar(20),
  cpf              varchar(20),
  data_nascimento  date,
  cep              varchar(10),
  logradouro       varchar(200),
  numero           varchar(20),
  complemento      varchar(100),
  bairro           varchar(100),
  cidade           varchar(100),
  estado           varchar(2),
  ativo            boolean default true,
  created_at       timestamptz default now()
);

-- PEDIDOS
create table if not exists public.pedidos (
  id               serial primary key,
  numero           varchar(50) not null unique,
  cliente_id       integer references public.clientes(id) on delete set null,
  subtotal         numeric(10,2) not null default 0,
  desconto         numeric(10,2) default 0,
  frete            numeric(10,2) default 0,
  total            numeric(10,2) not null default 0,
  forma_pagamento  varchar(20),
  status           varchar(20) default 'pendente' check (status in ('pendente','confirmado','enviado','entregue','cancelado')),
  observacoes      text,
  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

-- PEDIDO_ITENS
create table if not exists public.pedido_itens (
  id              serial primary key,
  pedido_id       integer not null references public.pedidos(id) on delete cascade,
  produto_id      integer references public.produtos(id) on delete set null,
  quantidade      integer not null default 1,
  preco_unitario  numeric(10,2) not null,
  subtotal        numeric(10,2) not null,
  created_at      timestamptz default now()
);

-- ============================================================
--  ROW LEVEL SECURITY — leitura pública de produtos/plataformas/categorias
-- ============================================================
alter table public.plataformas  enable row level security;
alter table public.categorias   enable row level security;
alter table public.produtos     enable row level security;
alter table public.clientes     enable row level security;
alter table public.pedidos      enable row level security;
alter table public.pedido_itens enable row level security;

-- Leitura pública (loja)
create policy "Leitura pública plataformas"  on public.plataformas  for select using (true);
create policy "Leitura pública categorias"   on public.categorias   for select using (true);
create policy "Leitura pública produtos"     on public.produtos      for select using (true);

-- Escrita pública (para carrinho/checkout funcionar sem auth)
-- ⚠️ Em produção, restrinja com auth.uid() ou service_role
create policy "Inserção pública clientes"    on public.clientes     for insert with check (true);
create policy "Leitura pública clientes"     on public.clientes     for select using (true);
create policy "Update clientes"              on public.clientes     for update using (true);

create policy "Inserção pública pedidos"     on public.pedidos      for insert with check (true);
create policy "Leitura pública pedidos"      on public.pedidos      for select using (true);
create policy "Update pedidos"               on public.pedidos      for update using (true);
create policy "Delete pedidos"               on public.pedidos      for delete using (true);

create policy "Inserção pública pedido_itens" on public.pedido_itens for insert with check (true);
create policy "Leitura pública pedido_itens"  on public.pedido_itens for select using (true);

-- Admin: escrita total (use service_role no backend ou restrinja com roles)
create policy "Admin escreve produtos"       on public.produtos     for all using (true);
create policy "Admin escreve plataformas"    on public.plataformas  for all using (true);
create policy "Admin escreve categorias"     on public.categorias   for all using (true);

-- ============================================================
--  DADOS DE EXEMPLO (opcional — apague se preferir começar vazio)
-- ============================================================
insert into public.plataformas (nome, fabricante, ano_lancamento, ativo) values
  ('Xbox 360',    'Microsoft', 2005, true),
  ('Xbox One',    'Microsoft', 2013, true),
  ('Xbox Series', 'Microsoft', 2020, true),
  ('PlayStation 3','Sony',     2006, true),
  ('PlayStation 4','Sony',     2013, true),
  ('PlayStation 5','Sony',     2020, true),
  ('Nintendo Switch','Nintendo',2017,true)
on conflict do nothing;

insert into public.categorias (nome, ativo) values
  ('Ação',        true),
  ('Aventura',    true),
  ('RPG',         true),
  ('Esportes',    true),
  ('Corrida',     true),
  ('Luta',        true),
  ('Terror',      true),
  ('FPS',         true),
  ('Simulação',   true),
  ('Estratégia',  true)
on conflict do nothing;
