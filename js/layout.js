// ============================================================
//  LAYOUT — injeta navbar e footer no body
// ============================================================
function renderNavbar(busca = '') {
  return `
<nav class="navbar-gv">
  <div class="container">
    <div class="d-flex align-items-center gap-4 flex-wrap">
      <a href="index.html" class="navbar-brand-gv">
        <i class="bi bi-controller"></i> Game<span>Vault</span>
      </a>
      <form class="search-bar d-flex flex-grow-1" style="max-width:420px" onsubmit="handleSearch(event)">
        <input type="text" class="form-control" id="searchInput" placeholder="Buscar jogos, consoles..." value="${busca}">
        <button type="submit" class="btn"><i class="bi bi-search"></i></button>
      </form>
      <div class="d-flex align-items-center gap-2 ms-auto">
        <a href="catalogo.html" class="nav-link-gv">Catálogo</a>
        <a href="catalogo.html?tipo=console" class="nav-link-gv">Consoles</a>
        <a href="catalogo.html?tipo=acessorio" class="nav-link-gv">Acessórios</a>
        <a href="carrinho.html" class="cart-btn ms-2">
          <i class="bi bi-bag"></i> Carrinho
          <span class="cart-badge">0</span>
        </a>
        <a href="login.html" class="nav-link-gv"><i class="bi bi-person"></i></a>
      </div>
    </div>
  </div>
</nav>
<div class="container mt-3" id="alertContainer"></div>`;
}

function renderFooter() {
  return `
<footer>
  <div class="container">
    <div class="row">
      <div class="col-md-4 mb-3">
        <div class="footer-brand mb-2"><i class="bi bi-controller"></i> GameVault</div>
        <p>A sua loja especializada em games. Xbox, PlayStation, consoles clássicos e muito mais.</p>
      </div>
      <div class="col-md-2 mb-3">
        <p class="fw-bold text-white mb-2" style="font-size:0.88rem">Navegação</p>
        <p class="mb-1"><a href="index.html" class="text-decoration-none" style="color:var(--gv-muted)">Início</a></p>
        <p class="mb-1"><a href="catalogo.html" class="text-decoration-none" style="color:var(--gv-muted)">Catálogo</a></p>
      </div>
      <div class="col-md-3 mb-3">
        <p class="fw-bold text-white mb-2" style="font-size:0.88rem">Plataformas</p>
        <p style="color:var(--gv-muted)">Xbox 360 • Xbox One • Xbox Series<br>PS3 • PS4 • PS5</p>
      </div>
      <div class="col-md-3 mb-3">
        <p class="fw-bold text-white mb-2" style="font-size:0.88rem">Contato</p>
        <p style="color:var(--gv-muted)"><i class="bi bi-envelope me-1"></i> contato@gamevault.com.br<br>
        <i class="bi bi-whatsapp me-1"></i> (49) 9 9999-9999</p>
      </div>
    </div>
    <hr class="divider">
    <p class="text-center mb-0" style="color:var(--gv-muted);font-size:0.78rem">
      © ${new Date().getFullYear()} GameVault — Todos os direitos reservados.
    </p>
  </div>
</footer>`;
}

function handleSearch(e) {
  e.preventDefault();
  const q = document.getElementById('searchInput').value.trim();
  window.location.href = `catalogo.html?busca=${encodeURIComponent(q)}`;
}

function showAlert(msg, type = 'success') {
  const c = document.getElementById('alertContainer');
  if (!c) return;
  c.innerHTML = `<div class="alert-${type}" style="display:flex;align-items:center;gap:0.5rem;margin-bottom:1rem">
    <i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>${msg}
  </div>`;
  setTimeout(() => c.innerHTML = '', 4000);
}

function renderProductCard(p) {
  const pf = precoFinal(p);
  const promo = temPromocao(p);
  const plat = p.plataformas?.nome ?? '—';
  const img = p.imagem
    ? `<img src="${p.imagem}" alt="${p.nome}" class="product-card-img">`
    : `<div class="product-card-img-placeholder"><i class="bi bi-controller"></i></div>`;
  const priceHtml = promo
    ? `<div class="price-original">${fmt(p.preco)}</div><div class="price-final">${fmt(pf)}</div>`
    : `<div class="price-normal">${fmt(pf)}</div>`;
  const promoTag = promo ? `<span class="badge-promo">OFERTA</span>` : '';
  const btnCarrinho = p.estoque > 0
    ? `<button class="btn-gv" style="padding:0.35rem 0.6rem;border-radius:6px" onclick="addToCart(event,${p.id})" title="Adicionar ao carrinho"><i class="bi bi-bag-plus"></i></button>`
    : `<span style="color:var(--gv-red);font-size:0.78rem;font-weight:600"><i class="bi bi-x-circle me-1"></i>Esgotado</span>`;
  return `
<div class="col-6 col-md-4 col-lg-3">
  <div class="product-card">
    <a href="produto.html?id=${p.id}" style="text-decoration:none">${img}</a>
    <div class="product-card-body">
      <div class="d-flex align-items-start justify-content-between gap-1 mb-1">
        <span class="product-card-plat">${plat}</span>${promoTag}
      </div>
      <a href="produto.html?id=${p.id}" style="text-decoration:none">
        <div class="product-card-title">${p.nome}</div>
      </a>
      <div class="product-card-price mt-2">${priceHtml}</div>
      <div class="d-flex gap-2 mt-2">
        <a href="produto.html?id=${p.id}" class="btn-outline-gv flex-grow-1" style="justify-content:center">Ver</a>
        ${btnCarrinho}
      </div>
    </div>
  </div>
</div>`;
}

// Dados do produto armazenados em cache para addToCart
window._prodCache = {};

async function addToCart(e, id) {
  e.stopPropagation();
  let p = window._prodCache[id];
  if (!p) {
    const { data } = await db.from('produtos').select('*, plataformas(nome), categorias(nome)').eq('id', id).single();
    p = data;
    window._prodCache[id] = p;
  }
  if (!p) return;
  // Passa objeto limpo para o Cart — sem relações aninhadas desnecessárias
  const pf = precoFinal(p);
  Cart.add({
    id:          Number(p.id),
    nome:        p.nome,
    imagem:      p.imagem || null,
    plataformas: p.plataformas ? { nome: p.plataformas.nome } : null,
    estoque:     Number(p.estoque) || 0,
    preco:       Number(p.preco)   || 0,
    preco_final: pf,
  }, 1);
  showToast(`"${p.nome}" adicionado ao carrinho!`);
}
