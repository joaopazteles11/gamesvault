# 🎮 GameVault — HTML + CSS + JS + Supabase

Versão estática do projeto **GameVault**, reescrita em HTML, CSS e JavaScript puro com banco de dados no **Supabase**.

---

## 📁 Estrutura de Arquivos

```
gamevault/
│
├── index.html          ← Página inicial (destaques, lançamentos, plataformas)
├── catalogo.html       ← Catálogo com filtros por plataforma, categoria, tipo e preço
├── produto.html        ← Detalhe do produto + adicionar ao carrinho
├── carrinho.html       ← Carrinho + checkout (salva pedido no Supabase)
├── login.html          ← Login / cadastro (via Supabase Auth)
│
├── css/
│   └── loja.css        ← Estilos da loja (dark theme GameVault)
│
├── js/
│   ├── supabase.js     ← 🔑 CONFIGURAÇÃO DA CONEXÃO (edite aqui)
│   ├── app.js          ← Carrinho (localStorage) + utilitários globais
│   └── layout.js       ← Navbar, footer, cards de produto reutilizáveis
│
├── admin/
│   ├── index.html      ← Dashboard (stats + últimos pedidos + estoque baixo)
│   ├── produtos.html   ← CRUD completo de produtos
│   ├── categorias.html ← CRUD de categorias
│   ├── plataformas.html← CRUD de plataformas
│   ├── clientes.html   ← CRUD de clientes
│   ├── pedidos.html    ← Gestão de pedidos + atualização de status
│   │
│   ├── css/
│   │   └── admin.css   ← Estilos do painel admin
│   └── js/
│       └── layout.js   ← Sidebar, topbar, modal helpers do admin
│
└── supabase_schema.sql ← SQL para criar as tabelas no Supabase
```

---

## ⚡ Setup em 3 passos

### 1. Configure o Supabase

1. Acesse [supabase.com](https://supabase.com) e abra seu projeto
2. Vá em **SQL Editor** e execute o conteúdo de `supabase_schema.sql`
3. Copie a **URL do projeto** e a **anon key** (em *Settings → API*)

### 2. Conecte ao projeto

Edite o arquivo **`js/supabase.js`** e substitua:

```js
const SUPABASE_URL    = 'https://SEU_PROJETO.supabase.co';
const SUPABASE_ANON_KEY = 'SUA_ANON_KEY';
```

### 3. Sirva os arquivos

Como são arquivos estáticos, qualquer servidor funciona:

```bash
# Python (mais simples)
python3 -m http.server 8080

# Node.js
npx serve .

# VS Code: instale a extensão "Live Server" e clique em "Go Live"
```

Acesse: `http://localhost:8080`

---

## 🗄️ Tabelas do Banco de Dados

| Tabela          | Descrição                              |
|-----------------|----------------------------------------|
| `plataformas`   | Xbox, PlayStation, Nintendo, etc.      |
| `categorias`    | Ação, RPG, Esportes, etc.              |
| `produtos`      | Jogos, consoles e acessórios           |
| `clientes`      | Dados dos clientes                     |
| `pedidos`       | Pedidos realizados                     |
| `pedido_itens`  | Itens de cada pedido                   |

---

## 🔧 Funcionalidades

### Loja
- ✅ Página inicial com destaques e lançamentos
- ✅ Catálogo com filtros por plataforma, categoria, tipo, preço e busca
- ✅ Detalhe do produto com produtos relacionados
- ✅ Carrinho persistente em `localStorage`
- ✅ Checkout com salvamento de pedido no Supabase
- ✅ Login / Cadastro via Supabase Auth

### Admin
- ✅ Dashboard com métricas (produtos, pedidos, clientes, receita)
- ✅ CRUD completo de produtos (com destaque, promoção, tipo, etc.)
- ✅ CRUD de categorias e plataformas
- ✅ CRUD de clientes com dados completos de endereço
- ✅ Gestão de pedidos com atualização de status
- ✅ Alerta de estoque baixo no dashboard

---

## 🚀 Deploy (GitHub + Supabase)

1. Faça push deste repositório para o GitHub
2. No Supabase, vá em **Settings → Integrations → GitHub** e conecte o repositório
3. Para hospedagem estática, use **Netlify**, **Vercel** ou **GitHub Pages**:
   - Netlify: arraste a pasta no dashboard ou configure via Git
   - GitHub Pages: ative em *Settings → Pages → Deploy from branch*

---

## 🔒 Segurança em Produção

As políticas RLS no `supabase_schema.sql` estão abertas (`using (true)`) para facilitar o desenvolvimento. Em produção, restrinja:

- Escrita em `produtos`, `categorias` e `plataformas` para usuários admin autenticados
- Leitura/escrita de `clientes` e `pedidos` apenas para o próprio usuário
- Use a **service_role key** apenas no servidor, nunca no frontend

---

## 🎨 Design

- Framework CSS: **Bootstrap 5.3** (grid e utilitários)
- Ícones: **Bootstrap Icons 1.11**
- Fontes: **Rajdhani** (títulos) + **Inter** (texto) via Google Fonts
- Tema: dark personalizado com variáveis CSS (`--gv-*`)
