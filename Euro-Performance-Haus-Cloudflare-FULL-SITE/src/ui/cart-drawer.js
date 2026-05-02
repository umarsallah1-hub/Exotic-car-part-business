// Cart drawer: renders items, opens/closes drawer, syncs badge.
import * as Cart from '../core/cart.js';
import { findProduct } from '../data/products.js';
import { $, $$, delegate, fmtUSD, escapeHtml } from '../core/dom.js';
import { showToast } from './toast.js';

const SEL = {
    body: '#cart-body',
    foot: '#cart-foot',
    total: '#cart-total',
    drawer: '#cart-drawer',
    overlay: '#cart-overlay',
    open: '#cart-btn, #mobile-cart-btn',
    close: '#cart-close',
    badge: '.cart-badge',
};

const emptyHtml = () =>
    `<div class="cart-empty">
    <div class="cart-empty-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
        <path d="M3 6h18"/>
        <path d="M16 10a4 4 0 01-8 0"/>
      </svg>
    </div>
    <p>Your cart is empty.</p>
    <a class="btn sm" href="shop.html">Browse Parts</a>
  </div>`;

const itemHtml = (item) => {
    const p = findProduct(item.id);
    if (!p) return '';
    const line = fmtUSD(p.price * item.qty);
    return `<div class="cart-item">
    <img class="cart-item-img" src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy">
    <div class="cart-item-info">
      <div class="cart-item-name">${escapeHtml(p.name)}</div>
      <div class="cart-item-sub">${escapeHtml(p.sub)}</div>
      <div class="cart-item-price">$${line}</div>
      <div class="cart-item-controls">
        <button class="qty-btn" data-cart-qty="${p.id}" data-delta="-1">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" data-cart-qty="${p.id}" data-delta="1">+</button>
        <button class="cart-remove-btn" data-cart-remove="${p.id}">Remove</button>
      </div>
    </div>
  </div>`;
};

function renderEmpty(body, foot) {
    body.innerHTML = emptyHtml();
    if (foot) foot.style.display = 'none';
}

function renderItems(body, list) {
    body.innerHTML = list.map(itemHtml).join('');
}

function renderFooter(foot, totalEl) {
    if (!foot) return;
    foot.style.display = '';
    if (totalEl) totalEl.textContent = `$${fmtUSD(Cart.total())}`;
}

function render() {
    const body = $(SEL.body);
    const foot = $(SEL.foot);
    const totalEl = $(SEL.total);
    if (!body) return;

    const list = Cart.items();
    if (!list.length) {
        renderEmpty(body, foot);
        return;
    }

    renderItems(body, list);
    renderFooter(foot, totalEl);
}

function syncBadge() {
    const c = Cart.count();
    $$(SEL.badge).forEach((el) => {
        el.textContent = c;
        el.style.display = c > 0 ? 'flex' : 'none';
    });
}

export function open() {
    const d = $(SEL.drawer);
    const o = $(SEL.overlay);
    d?.classList.add('is-open');
    o?.classList.add('is-visible');
    document.body.classList.add('cart-open');
    render();
}

export function close() {
    const d = $(SEL.drawer);
    const o = $(SEL.overlay);
    const wasOpen = d?.classList.contains('is-open');
    d?.classList.remove('is-open');
    o?.classList.remove('is-visible');
    document.body.classList.remove('cart-open');
    if (wasOpen) $('#cart-btn')?.focus?.();
}

// "Add to cart" — exported so other modules (cards) call us, not Cart directly.
// This keeps toast + drawer side effects in one place.
export function addToCart(id) {
    Cart.add(id);
    const p = findProduct(id);
    if (p) showToast(`${p.name} added to cart`);
    open();
}

export function init() {
    // Live re-render on any cart change
    Cart.subscribe(() => { syncBadge(); render(); });

    // Add-to-cart buttons (delegated, anywhere on page)
    delegate('click', '.btn-add[data-cart-id]', (e, btn) => {
        e.preventDefault();
        const id = btn.dataset.cartId;
        if (id) addToCart(id);
    });

    // Drawer-internal qty/remove buttons (delegated; no inline onclick)
    delegate('click', '[data-cart-qty]', (_, btn) => {
        Cart.changeQty(btn.dataset.cartQty, Number(btn.dataset.delta) || 0);
    });

    delegate('click', '[data-cart-remove]', (_, btn) => {
        Cart.remove(btn.dataset.cartRemove);
    });

    // Open/close
    $$(SEL.open).forEach((b) => b?.addEventListener('click', open));
    $(SEL.close)?.addEventListener('click', close);
    $(SEL.overlay)?.addEventListener('click', close);

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (document.body.classList.contains('lightbox-open')) return;
        if (document.body.classList.contains('cart-open')) close();
    });
}