// ============================================================
//  CARRINHO — persiste em localStorage
// ============================================================
const Cart = {
  get() {
    try {
      const raw = localStorage.getItem('gv_cart');
      if (!raw) return [];
      const items = JSON.parse(raw);
      // Garante que preco_final existe em todos os itens
      return items.map(i => ({
        ...i,
        id:          Number(i.id),
        quantidade:  Number(i.quantidade) || 1,
        preco_final: Number(i.preco_final) || Number(i.preco) || 0,
      }));
    } catch (e) {
      console.warn('[Cart] Erro ao ler localStorage, limpando.', e);
      localStorage.removeItem('gv_cart');
      return [];
    }
  },

  save(items) {
    localStorage.setItem('gv_cart', JSON.stringify(items));
    Cart.updateBadge();
  },

  add(produto, qty = 1) {
    const items = Cart.get();
    const id    = Number(produto.id);
    const pf    = Number(produto.preco_final) || Number(produto.preco) || 0;
    const idx   = items.findIndex(i => i.id === id);

    if (idx >= 0) {
      const maxEstoque = Number(produto.estoque) || 99;
      items[idx].quantidade = Math.min(items[idx].quantidade + qty, maxEstoque);
    } else {
      items.push({
        id,
        nome:        produto.nome,
        imagem:      produto.imagem || null,
        plataformas: produto.plataformas || null,
        estoque:     Number(produto.estoque) || 0,
        preco:       Number(produto.preco) || 0,
        preco_final: pf,
        quantidade:  qty,
      });
    }
    Cart.save(items);
  },

  remove(id) {
    Cart.save(Cart.get().filter(i => i.id !== Number(id)));
  },

  update(id, qty) {
    const items = Cart.get();
    const idx   = items.findIndex(i => i.id === Number(id));
    if (idx >= 0) {
      if (qty <= 0) {
        items.splice(idx, 1);
      } else {
        items[idx].quantidade = qty;
      }
    }
    Cart.save(items);
  },

  clear() {
    Cart.save([]);
  },

  total() {
    return Cart.get().reduce((s, i) => s + (i.preco_final * i.quantidade), 0);
  },

  count() {
    return Cart.get().reduce((s, i) => s + i.quantidade, 0);
  },

  updateBadge() {
    document.querySelectorAll('.cart-badge').forEach(el => {
      const n = Cart.count();
      el.textContent = n;
      el.style.display = n > 0 ? 'flex' : 'none';
    });
  }
};

// ============================================================
//  UTILITÁRIOS GLOBAIS
// ============================================================
function fmt(val) {
  return Number(val).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
function precoFinal(p) {
  const promo = Number(p.preco_promocional);
  const normal = Number(p.preco);
  return (promo > 0 && promo < normal) ? promo : normal;
}
function temPromocao(p) {
  const promo = Number(p.preco_promocional);
  const normal = Number(p.preco);
  return promo > 0 && promo < normal;
}
function showToast(msg, type = 'success') {
  const el = document.createElement('div');
  el.className = `gv-toast gv-toast-${type}`;
  el.innerHTML = `<i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>${msg}`;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('show'), 10);
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 300); }, 3000);
}
