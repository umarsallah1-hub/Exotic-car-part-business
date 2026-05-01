export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export const escapeHtml = (s) =>
    String(s)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll('\'', '&#39;');

export const fmtUSD = (n) =>
    n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// One-shot delegated listener attached to document.
const _delegated = new Set();
export function delegate(eventType, selector, handler, key) {
    const k = key || `${eventType}::${selector}`;
    if (_delegated.has(k)) return;
    _delegated.add(k);
    document.addEventListener(eventType, (e) => {
        const match = e.target.closest(selector);
        if (match) handler(e, match);
    });
}