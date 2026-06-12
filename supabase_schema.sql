-- ============================================================
--  GAMEVAULT — Schema Supabase
--  Execute TODO este arquivo no SQL Editor do seu projeto:
--  Supabase → SQL Editor → New Query → cole e clique Run
-- ============================================================

-- Remove tabelas existentes (ordem importa por causa das FKs)
drop table if exists public.pedido_itens  cascade;
drop table if exists public.pedidos       cascade;
drop table if exists public.produtos      cascade;
drop table if exists public.clientes      cascade;
drop table if exists public.categorias    cascade;
drop table if exists public.plataformas   cascade;

-- ============================================================
--  PLATAFORMAS
-- ============================================================
create table public.plataformas (
  id              serial primary key,
  nome            varchar(100) not null,
  fabricante      varchar(100),
  ano_lancamento  integer,
  imagem          text,
  ativo           boolean not null default true,
  created_at      timestamptz not null default now()
);

-- ============================================================
--  CATEGORIAS
-- ============================================================
create table public.categorias (
  id          serial primary key,
  nome        varchar(100) not null,
  descricao   text,
  ativo       boolean not null default true,
  created_at  timestamptz not null default now()
);

-- ============================================================
--  PRODUTOS
-- ============================================================
create table public.produtos (
  id                    serial primary key,
  nome                  varchar(200) not null,
  descricao             text,
  preco                 numeric(10,2) not null default 0,
  preco_promocional     numeric(10,2),
  estoque               integer not null default 0,
  tipo                  varchar(20) not null default 'jogo'
                          check (tipo in ('jogo','console','acessorio')),
  classificacao_etaria  varchar(10),
  plataforma_id         integer references public.plataformas(id) on delete set null,
  categoria_id          integer references public.categorias(id)  on delete set null,
  desenvolvedora        varchar(150),
  distribuidora         varchar(150),
  data_lancamento       date,
  imagem                text,
  destaque              boolean not null default false,
  ativo                 boolean not null default true,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

-- ============================================================
--  CLIENTES
-- ============================================================
create table public.clientes (
  id               serial primary key,
  nome             varchar(150) not null,
  email            varchar(200) not null unique,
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
  ativo            boolean not null default true,
  created_at       timestamptz not null default now()
);

-- ============================================================
--  PEDIDOS
-- ============================================================
create table public.pedidos (
  id               serial primary key,
  numero           varchar(50) not null unique,
  cliente_id       integer references public.clientes(id) on delete set null,
  subtotal         numeric(10,2) not null default 0,
  desconto         numeric(10,2) not null default 0,
  frete            numeric(10,2) not null default 0,
  total            numeric(10,2) not null default 0,
  forma_pagamento  varchar(20),
  status           varchar(20) not null default 'pendente'
                     check (status in ('pendente','confirmado','enviado','entregue','cancelado')),
  observacoes      text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- ============================================================
--  PEDIDO_ITENS
-- ============================================================
create table public.pedido_itens (
  id              serial primary key,
  pedido_id       integer not null references public.pedidos(id)  on delete cascade,
  produto_id      integer          references public.produtos(id) on delete set null,
  quantidade      integer not null default 1,
  preco_unitario  numeric(10,2) not null,
  subtotal        numeric(10,2) not null,
  created_at      timestamptz not null default now()
);

-- ============================================================
--  ROW LEVEL SECURITY — habilita mas libera tudo via policy
--  (suficiente para desenvolvimento; restrinja em produção)
-- ============================================================
alter table public.plataformas   enable row level security;
alter table public.categorias    enable row level security;
alter table public.produtos      enable row level security;
alter table public.clientes      enable row level security;
alter table public.pedidos       enable row level security;
alter table public.pedido_itens  enable row level security;

-- Policies: acesso total via anon key (ideal para MVP/dev)
create policy "acesso_total" on public.plataformas  for all using (true) with check (true);
create policy "acesso_total" on public.categorias   for all using (true) with check (true);
create policy "acesso_total" on public.produtos     for all using (true) with check (true);
create policy "acesso_total" on public.clientes     for all using (true) with check (true);
create policy "acesso_total" on public.pedidos      for all using (true) with check (true);
create policy "acesso_total" on public.pedido_itens for all using (true) with check (true);

-- ============================================================
--  DADOS DE EXEMPLO
-- ============================================================
insert into public.plataformas (nome, fabricante, ano_lancamento, ativo) values
  ('Xbox 360',       'Microsoft', 2005, true),
  ('Xbox One',       'Microsoft', 2013, true),
  ('Xbox Series X',  'Microsoft', 2020, true),
  ('PlayStation 3',  'Sony',      2006, true),
  ('PlayStation 4',  'Sony',      2013, true),
  ('PlayStation 5',  'Sony',      2020, true),
  ('Nintendo Switch','Nintendo',  2017, true);

insert into public.categorias (nome, ativo) values
  ('Ação',       true),
  ('Aventura',   true),
  ('RPG',        true),
  ('Esportes',   true),
  ('Corrida',    true),
  ('Luta',       true),
  ('Terror',     true),
  ('FPS',        true),
  ('Simulação',  true),
  ('Estratégia', true);

-- Produto de exemplo (usa os IDs gerados acima)
insert into public.produtos (nome, descricao, preco, preco_promocional, estoque, tipo, plataforma_id, categoria_id, desenvolvedora, destaque, ativo)
values (
  'God of War Ragnarök',
  'Continue a jornada épica de Kratos e Atreus no mundo nórdico.',
  299.90, 199.90, 15, 'jogo',
  (select id from public.plataformas where nome = 'PlayStation 5' limit 1),
  (select id from public.categorias  where nome = 'Ação'          limit 1),
  'Santa Monica Studio', true, true
);

-- ============================================================
--  VERIFICAÇÃO FINAL — deve retornar as linhas inseridas
-- ============================================================
select 'plataformas' as tabela, count(*) as total from public.plataformas
union all
select 'categorias',  count(*) from public.categorias
union all
select 'produtos',    count(*) from public.produtos;
