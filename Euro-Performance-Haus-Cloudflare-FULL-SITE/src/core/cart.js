import { readJSON, writeJSON } from './storage.js';
import { findProduct } from '../data/products.js';

const KEY = 'velox_cart_v3';
const subs = new Set();

let _items = readJSON(KEY, []);

const persist = () => {
    writeJSON(KEY, _items);
    subs.forEach((fn) => fn(_items));
};

export const subscribe = (fn) => {
    subs.add(fn);
    fn(_items);
    return () => subs.delete(fn);
};

export const items = () => _items.slice();

export const count = () => _items.reduce((n, i) => n + i.qty, 0);

export const total = () =>
    _items.reduce((sum, i) => {
        const p = findProduct(i.id);
        return sum + (p ? p.price * i.qty : 0);
    }, 0);

export function add(id) {
    const i = _items.findIndex((x) => x.id === id);
    if (i > -1) _items[i].qty += 1;
    else _items.push({ id, qty: 1 });
    persist();
}

export function remove(id) {
    _items = _items.filter((x) => x.id !== id);
    persist();
}

export function changeQty(id, delta) {
    const i = _items.findIndex((x) => x.id === id);
    if (i === -1) return;
    const next = _items[i].qty + delta;
    if (next < 1) { remove(id); return; }
    _items[i].qty = next;
    persist();
}