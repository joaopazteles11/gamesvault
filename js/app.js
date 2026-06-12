// ============================================================
//  CARRINHO — persiste em localStorage
// ============================================================
const Cart = {
  get() {
    return JSON.parse(localStorage.getItem('gv_cart') || '[]');
  },
  save(items) {
    localStorage.setItem('gv_cart', JSON.stringify(items));
    Cart.updateBadge();
  },
  add(produto, qty = 1) {
    const items = Cart.get();
    const idx = items.findIndex(i => i.id === produto.id);
    if (idx >= 0) {
      items[idx].quantidade = Math.min(items[idx].quantidade + qty, produto.estoque);
    } else {
      items.push({ ...produto, quantidade: qty });
    }
    Cart.save(items);
  },
  remove(id) {
    Cart.save(Cart.get().filter(i => i.id !== id));
  },
  update(id, qty) {
    const items = Cart.get();
    const idx = items.findIndex(i => i.id === id);
    if (idx >= 0) {
      if (qty <= 0) { items.splice(idx, 1); }
      else { items[idx].quantidade = qty; }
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

// Utilitários globais
function fmt(val) {
  return Number(val).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
function precoFinal(p) {
  return p.preco_promocional && p.preco_promocional < p.preco ? Number(p.preco_promocional) : Number(p.preco);
}
function temPromocao(p) {
  return p.preco_promocional && Number(p.preco_promocional) < Number(p.preco);
}
function showToast(msg, type = 'success') {
  const el = document.createElement('div');
  el.className = `gv-toast gv-toast-${type}`;
  el.innerHTML = `<i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>${msg}`;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('show'), 10);
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 300); }, 3000);
}
