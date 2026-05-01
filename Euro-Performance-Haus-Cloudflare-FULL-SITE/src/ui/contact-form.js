// Contact form: prefill from cart, validate, fake-send.
import * as Cart from '../core/cart.js';
import { findProduct } from '../data/products.js';
import { $, fmtUSD } from '../core/dom.js';

function prefillFromCart() {
    const msgField = $('#message');
    const list = Cart.items();
    if (!msgField || !list.length || msgField.value) return;

    const lines = list
        .map((item) => {
            const p = findProduct(item.id);
            return p ? `• ${p.name} (x${item.qty}) — $${fmtUSD(p.price * item.qty)}` : '';
        })
        .filter(Boolean)
        .join('\n');

    msgField.value = `Order inquiry:\n${lines}\n\nTotal: $${fmtUSD(Cart.total())}\n\nMy car: `;
}

export function init() {
    const form = $('#contact-form');
    const note = $('#form-note');
    if (!form) return;

    prefillFromCart();

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
            if (note) note.textContent = 'Please complete every field so we can confirm fitment and reply accurately.';
            return;
        }
        if (note) note.textContent = 'Message sent. We will reply within 24 hours.';
        form.reset();
    });
}