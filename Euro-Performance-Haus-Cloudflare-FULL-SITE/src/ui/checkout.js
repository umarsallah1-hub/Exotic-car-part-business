// Stripe checkout: POSTs cart to a configurable endpoint, then redirects.
import * as Cart from '../core/cart.js';
import { $ } from '../core/dom.js';
import { showToast } from './toast.js';

const BTN_SEL = '.cart-checkout-btn';

function endpoint() {
    if (typeof globalThis.VELOX_STRIPE_CHECKOUT_URL === 'string' && globalThis.VELOX_STRIPE_CHECKOUT_URL.trim()) {
        return globalThis.VELOX_STRIPE_CHECKOUT_URL.trim();
    }
    const meta = document.querySelector('meta[name="velox-stripe-checkout"]');
    if (meta?.content?.trim()) return meta.content.trim();
    return '/stripe/checkout';
}

async function start(btn) {
    const list = Cart.items();
    if (!list.length) { showToast('Your cart is empty'); return; }

    if (btn) { btn.disabled = true; btn.textContent = 'Redirecting…'; }

    const base = globalThis.location.origin + globalThis.location.pathname.replace(/\/[^/]*$/, '/');
    const payload = {
        items: list.map(({ id, qty }) => ({ id, qty })),
        success_url: `${base}contact.html?checkout=success`,
        cancel_url: `${base}shop.html?checkout=cancelled`,
    };

    try {
        const res = await fetch(endpoint(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.url) throw new Error(data?.error || 'Checkout failed. Please try again.');
        globalThis.location.href = data.url;
    } catch (err) {
        console.error('Stripe checkout error:', err);
        showToast(err?.message || 'Checkout failed. Please try again.');
        if (btn) { btn.disabled = false; btn.textContent = 'Checkout'; }
    }
}

export function init() {
    const btn = $(BTN_SEL);
    if (!btn || btn.dataset.checkoutBound === '1') return;
    btn.dataset.checkoutBound = '1';
    btn.addEventListener('click', (e) => { e.preventDefault(); start(btn); });
}