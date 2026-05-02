import { readJSON, writeJSON } from './storage.js';
import { findProduct } from '../data/products.js';

const KEY = 'velox_cart_v3';
const subs = new Set();

function isValidCartItem(item) {
    return item && typeof item.id === 'string' && Number.isFinite(item.qty) && item.qty > 0;
}

function normalizeItems(items) {
    if (!Array.isArray(items)) return [];
    return items
        .filter(isValidCartItem)
        .map((item) => ({ id: item.id, qty: Math.max(1, Number(item.qty)) }));
}

let _items = normalizeItems(readJSON(KEY, []));

function notifySubscribers() {
    const snapshot = items();
    subs.forEach((fn) => fn(snapshot));
}

function persist() {
    writeJSON(KEY, _items);
    notifySubscribers();
}

export const subscribe = (fn) => {
    subs.add(fn);
    fn(items());
    return () => subs.delete(fn);
};

export const items = () => _items.map(({ id, qty }) => ({ id, qty }));

export const count = () => _items.reduce((n, i) => n + i.qty, 0);

export const total = () =>
    _items.reduce((sum, item) => {
        const product = findProduct(item.id);
        return sum + (product ? product.price * item.qty : 0);
    }, 0);

function findItemIndex(id) {
    return _items.findIndex((item) => item.id === id);
}

function setItems(items) {
    _items = normalizeItems(items);
    persist();
}

function updateQuantity(id, quantity) {
    const index = findItemIndex(id);
    if (index === -1) {
        _items = [..._items, { id, qty: quantity }];
    } else {
        _items = _items.map((item, idx) =>
            idx === index ? { ...item, qty: quantity } : item
        );
    }
    persist();
}

function changeQuantity(id, delta) {
    if (!id || !Number.isFinite(delta) || delta === 0) return;

    const index = findItemIndex(id);
    if (index === -1) {
        if (delta > 0) {
            _items = [..._items, { id, qty: delta }];
            persist();
        }
        return;
    }

    const nextQty = _items[index].qty + delta;
    if (nextQty < 1) {
        remove(id);
        return;
    }

    updateQuantity(id, nextQty);
}

export function add(id, qty = 1) {
    if (!id || !Number.isFinite(qty) || qty < 1) return;
    changeQuantity(id, qty);
}

export function remove(id) {
    if (!id) return;
    const nextItems = _items.filter((item) => item.id !== id);
    if (nextItems.length === _items.length) return;
    setItems(nextItems);
}

export function changeQty(id, delta) {
    const i = _items.findIndex((x) => x.id === id);
    if (i === -1) return;
    const next = _items[i].qty + delta;
    if (next < 1) { remove(id); return; }
    _items[i].qty = next;
    persist();
}