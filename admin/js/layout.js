// ============================================================
//  ADMIN LAYOUT — preenche elementos existentes no HTML
//  NÃO sobrescreve document.body.innerHTML
// ============================================================
function renderAdminLayout(pageTitle, activeRoute) {
  const links = [
    { href: 'index.html',       icon: 'bi-speedometer2', label: 'Dashboard',    route: 'dashboard',   section: 'Painel' },
    { href: 'produtos.html',    icon: 'bi-box-seam',     label: 'Produtos',     route: 'produtos',    section: 'Catálogo' },
    { href: 'categorias.html',  icon: 'bi-tags',         label: 'Categorias',   route: 'categorias',  section: null },
    { href: 'plataformas.html', icon: 'bi-device-ssd',   label: 'Plataformas',  route: 'plataformas', section: null },
    { href: 'pedidos.html',     icon: 'bi-receipt',      label: 'Pedidos',      route: 'pedidos',     section: 'Vendas' },
    { href: 'clientes.html',    icon: 'bi-people',       label: 'Clientes',     route: 'clientes',    section: null },
    { href: '../index.html',    icon: 'bi-shop',         label: 'Ver Loja',     route: null,          section: 'Loja', external: true },
  ];

  let navHtml = '';
  let lastSection = null;
  links.forEach(l => {
    if (l.section && l.section !== lastSection) {
      navHtml += `<div class="nav-section${lastSection ? ' mt-2' : ''}">${l.section}</div>`;
      lastSection = l.section;
    }
    const active = l.route === activeRoute ? ' active' : '';
    const ext = l.external ? ' target="_blank"' : '';
    const extra = l.external ? `<i class="bi bi-box-arrow-up-right ms-auto" style="font-size:0.7rem"></i>` : '';
    navHtml += `<a href="${l.href}" class="nav-link${active}"${ext}><i class="bi ${l.icon}"></i> ${l.label}${extra}</a>`;
  });

  // Preenche elementos já existentes no HTML — não destrói o body
  const sidebarNav = document.getElementById('sidebar-nav');
  if (sidebarNav) sidebarNav.innerHTML = navHtml;

  const topbarTitle = document.getElementById('topbar-title');
  if (topbarTitle) topbarTitle.textContent = pageTitle;

  document.title = pageTitle + ' — GameVault Admin';
}

function showAdminAlert(msg, type = 'success') {
  const b = document.getElementById('alert-box');
  if (!b) return;
  b.innerHTML = `<div class="alert-${type}"><i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>${msg}</div>`;
  setTimeout(() => { b.innerHTML = ''; }, 4000);
}

function statusBadge(status) {
  const map = {
    pendente:   ['warning', 'Pendente'],
    confirmado: ['info',    'Confirmado'],
    enviado:    ['primary', 'Enviado'],
    entregue:   ['success', 'Entregue'],
    cancelado:  ['danger',  'Cancelado'],
  };
  const [color, label] = map[status] || ['secondary', status];
  const bg = {
    warning:  'rgba(255,215,0,0.15)',
    info:     'rgba(0,212,255,0.15)',
    primary:  'rgba(123,47,255,0.15)',
    success:  'rgba(0,255,136,0.15)',
    danger:   'rgba(255,68,102,0.15)',
    secondary:'rgba(108,122,150,0.15)'
  };
  const fg = {
    warning:  'var(--gv-yellow)',
    info:     'var(--gv-accent)',
    primary:  '#b084ff',
    success:  'var(--gv-green)',
    danger:   'var(--gv-red)',
    secondary:'var(--gv-muted)'
  };
  return `<span class="badge-status" style="background:${bg[color]||bg.secondary};color:${fg[color]||fg.secondary}">${label}</span>`;
}

function fmt(val) {
  return Number(val).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function openModal(html) {
  // Remove modal anterior se existir
  document.querySelector('.modal-overlay')?.remove();
  const ov = document.createElement('div');
  ov.className = 'modal-overlay';
  ov.innerHTML = html;
  ov.addEventListener('click', e => { if (e.target === ov) closeModal(); });
  document.body.appendChild(ov);
  return ov;
}

function closeModal() {
  document.querySelector('.modal-overlay')?.remove();
}
