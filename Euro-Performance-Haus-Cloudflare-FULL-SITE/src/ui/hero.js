// Home hero: brand-matched preview image + tab switcher.
import { $, $$ } from '../core/dom.js';

const ORDER = ['audi', 'bmw', 'mercedes'];

const SHOTS = {
    audi: {
        src: 'images/audi-front-end-user.png',
        alt: 'Audi front-end performance view',
        cap: 'Audi — front-end performance view.',
    },
    bmw: {
        src: 'images/bmw-front-end-user.png',
        alt: 'BMW front-end performance view',
        cap: 'BMW M3 G80 — front-end performance view.',
    },
    mercedes: {
        src: 'images/mercedes-front-end-user.png',
        alt: 'Mercedes-AMG front-end performance view',
        cap: 'Mercedes-AMG — front-end performance view.',
    },
};

export function init() {
    const img = $('#hero-car-img');
    const cap = $('#hero-car-caption');
    const tabs = $$('.hero-brand-tab');
    const tablist = $('#hero-brand-tabs');
    if (!img || !tabs.length) return;

    const activate = (brand, opts = {}) => {
        const s = SHOTS[brand];
        if (!s) return;
        // Cache-bust on user change so swapped bitmaps don't go stale.
        img.src = opts.initial ? s.src : `${s.src}${s.src.includes('?') ? '&' : '?'}ix=${Date.now()}`;
        img.alt = s.alt;
        if (cap) cap.textContent = s.cap;
        tabs.forEach((t) => {
            const on = t.dataset.brand === brand;
            t.classList.toggle('active', on);
            t.setAttribute('aria-selected', on ? 'true' : 'false');
            t.setAttribute('tabindex', on ? '0' : '-1');
        });
    };

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            activate(tab.dataset.brand);
            tab.focus();
        });
    });

    if (tablist) {
        tablist.addEventListener('keydown', (e) => {
            const cur = $('.hero-brand-tab.active');
            if (!cur) return;
            const i = ORDER.indexOf(cur.dataset.brand);
            if (i === -1) return;

            const moves = {
                ArrowRight: (i + 1) % ORDER.length,
                ArrowDown: (i + 1) % ORDER.length,
                ArrowLeft: (i - 1 + ORDER.length) % ORDER.length,
                ArrowUp: (i - 1 + ORDER.length) % ORDER.length,
                Home: 0,
                End: ORDER.length - 1,
            };
            const next = moves[e.key];
            if (next == null) return;
            e.preventDefault();
            activate(ORDER[next]);
            $('.hero-brand-tab.active')?.focus();
        });
    }

    const start = $('.hero-brand-tab.active');
    activate(start ? start.dataset.brand : 'bmw', { initial: true });
}