// Mobile nav: hamburger toggle + close-on-link-click.
import { $ } from '../core/dom.js';

export function init() {
    const toggle = $('#nav-toggle');
    const nav = $('#mobile-nav');
    if (!toggle || !nav) return;

    const setOpen = (open) => {
        document.body.classList.toggle('nav-open', open);
        nav.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    toggle.addEventListener('click', () => {
        const willOpen = !document.body.classList.contains('nav-open');
        setOpen(willOpen);
    });

    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
}