// Product cards + grid rendering + filter pills + featured rail.
import { PRODUCTS, productPhotoUrls, makeName } from '../data/products.js';
import { $, $$, delegate, fmtUSD, escapeHtml } from '../core/dom.js';

const BADGE_LABEL = { bestseller: 'BEST SELLER', instock: 'In stock', hot: 'High demand' };
const BADGE_CLASS = { bestseller: 'badge-bestseller', instock: 'badge-instock', hot: 'badge-hot' };

const CAT_NAME = {
    all: 'Shop', grille: 'Grilles', carbon: 'Carbon Fibre', exhaust: 'Exhausts',
    downpipe: 'Downpipes', intake: 'Intakes', wheel: 'Wheels', steering: 'Steering Wheels',
};

const badgeHtml = (badge) => {
    if (!badge) return '';
    return `<div class="pcard-badges"><span class="badge ${BADGE_CLASS[badge] || ''}">${BADGE_LABEL[badge] || badge}</span></div>`;
};

const thumbSrc = (url) => {
    if (url.includes('images.pexels.com')) {
        return `${url}${url.includes('?') ? '&' : '?'}w=200&h=200&auto=compress&cs=tinysrgb&fit=crop`;
    }
    return `${url}${url.includes('?') ? '&' : '?'}w=200&auto=format&fit=crop&q=78`;
};

const thumbsHtml = (photos, ariaLabel) => {
    if (photos.length <= 1) return '';
    const buttons = photos.map((url, idx) => `
    <button type="button" class="pcard-thumb${idx === 0 ? ' is-active' : ''}" role="tab"
            aria-selected="${idx === 0 ? 'true' : 'false'}" data-idx="${idx}"
            tabindex="${idx === 0 ? '0' : '-1'}">
      <img src="${thumbSrc(url)}" alt="" loading="lazy">
    </button>`).join('');
    return `<div class="pcard-thumb-row" role="tablist" aria-label="Alternate photos for ${ariaLabel}">${buttons}</div>`;
};

const priceHtml = (p) => {
    const num = fmtUSD(p.price);
    const from = p.fromPrice ? 'From ' : '';
    return `<span class="pcard-price${p.fromPrice ? ' pcard-price--from' : ''}">${from}<span class="pcard-price-num">$${num}</span> <span class="pcard-price-curr">USD</span></span>`;
};

const reviewsHtml = (p) => {
    if (p.reviews == null) return '';

    const rating = Number(p.rating ?? 5);
    const starsOn = Math.round(rating);

    const stars = Array.from({ length: 5 }, (_, i) =>
        `<span class="pcard-star${i < starsOn ? ' is-on' : ''}">★</span>`
    ).join('');

    return `
        <div class="pcard-rating" aria-label="Customer rating ${rating} out of 5, ${p.reviews} reviews">
            <span class="pcard-stars" aria-hidden="true">${stars}</span>
            <span class="pcard-rev-count">(${p.reviews})</span>
        </div>
    `;
};

export function cardHtml(p) {
    const safeAria = escapeHtml(p.name);
    const photos = productPhotoUrls(p);
    const photosEnc = encodeURIComponent(JSON.stringify(photos));
    const stockRow = (p.badge === 'instock' || p.badge === 'bestseller') ? '<div class="pcard-stock">In stock</div>' : '';

    return `<div class="pcard${p.cat === 'exhaust' ? ' pcard--exhaust' : ''}" data-make="${p.make}" data-cat="${p.cat}" data-photos-enc="${photosEnc}">
    <div class="pcard-img-wrap" role="button" tabindex="0" aria-label="Enlarge photo gallery: ${safeAria}">
      <img class="pcard-hero-img" src="${photos[0]}" alt="${escapeHtml(p.name)}" loading="lazy">
      ${badgeHtml(p.badge)}
      ${thumbsHtml(photos, safeAria)}
      <div class="pcard-quick"><button type="button" class="btn-add" data-cart-id="${p.id}">Add to cart</button></div>
    </div>
    <div class="pcard-body">
      ${stockRow}
      <span class="pcard-make">${makeName(p.make)}</span>
      <h3 class="pcard-name">${escapeHtml(p.name)}</h3>
      ${reviewsHtml(p)}
      <p class="pcard-sub">${escapeHtml(p.sub)}</p>
      <div class="pcard-foot">
        ${priceHtml(p)}
        <button type="button" class="btn-add sm" data-cart-id="${p.id}">Add to cart</button>
      </div>
    </div>
  </div>`;
}

function renderGrid(make, cat) {
    const grid = $('#product-grid');
    const noRes = $('#no-results');
    if (!grid) return;

    const list = PRODUCTS.filter((p) =>
        (make === 'all' || p.make === make) && (cat === 'all' || p.cat === cat));

    if (!list.length) {
        grid.innerHTML = '';
        if (noRes) noRes.style.display = '';
        return;
    }
    if (noRes) noRes.style.display = 'none';
    grid.innerHTML = list.map(cardHtml).join('');
}

export function renderFeatured() {
    const grid = $('#featured-grid');
    if (!grid) return;
    const makes = ['audi', 'bmw', 'mercedes'];

    const cols = makes.map((make) => {
        let pick = PRODUCTS.filter((p) => p.make === make && p.badge === 'bestseller');
        pick = (pick.length < 4 ? PRODUCTS.filter((p) => p.make === make) : pick).slice(0, 4);
        return `<section class="featured-col" data-make="${make}" aria-label="${makeName(make)} picks">
      <header class="featured-col-head">
        <span class="featured-col-eyebrow">Featured</span>
        <h3 class="featured-col-title">${makeName(make)}</h3>
        <p class="featured-col-desc">Every photo in this column is ${makeName(make)}.</p>
      </header>
      <div class="featured-col-grid">${pick.map(cardHtml).join('')}</div>
    </section>`;
    }).join('');

    grid.innerHTML = `<div class="featured-rail" role="region" aria-label="Featured parts by marque">${cols}</div>`;
}

function buildBreadcrumb(make, cat) {
    const makeLabel = make === 'all' ? '' : makeName(make);

    if (cat === 'all') {
        return make === 'all'
            ? 'Shop'
            : makeLabel + ' — all parts';
    }

    const cn = CAT_NAME[cat] || 'Shop';
    const prefix = make === 'all' ? '' : makeLabel + ' · ';
    return prefix + cn;
}

function updateHero(cat, title, lead, bullets) {
    if (!title || !lead) return;

    if (cat === 'exhaust') {
        title.textContent = 'Exhausts';
        lead.textContent = 'Valved and cat-back hardware for Audi, BMW, and Mercedes. Chassis and trim are confirmed before shipment. Contact us for a fitment check.';
        if (bullets) bullets.hidden = false;
        return;
    }

    title.innerHTML = 'Find your <span class="page-hero-accent">upgrade.</span>';
    lead.textContent = 'Filter by brand and category to find the exact part for your car.';
    if (bullets) bullets.hidden = true;
}

function updateShopChrome(make, cat) {
    const here = $('#shop-bc-here');
    if (!here) return;

    here.textContent = buildBreadcrumb(make, cat);

    updateHero(
        cat,
        $('#shop-hero-title'),
        $('#shop-hero-lead'),
        $('#shop-cat-bullets')
    );
}

function updateFilterUrl(make, cat) {
    const url = new URL(globalThis.location.href);
    url.search = '';
    if (make && make !== 'all') url.searchParams.set('make', make);
    if (cat && cat !== 'all') url.searchParams.set('cat', cat);
    history.replaceState(null, '', url);
}

export function initFilters() {
    const pills = $$('.fpill');
    if (!pills.length) return;

    const params = new URLSearchParams(globalThis.location.search);
    const state = {
        make: params.get('make') || 'all',
        cat: params.get('cat') || 'all',
    };

    const syncPills = () => {
        pills.forEach((pill) => {
            if (pill.dataset.make !== undefined) pill.classList.toggle('active', pill.dataset.make === state.make);
            if (pill.dataset.cat !== undefined) pill.classList.toggle('active', pill.dataset.cat === state.cat);
        });
    };

    const setState = ({ make = state.make, cat = state.cat } = {}) => {
        state.make = make;
        state.cat = cat;
        syncPills();
        renderGrid(state.make, state.cat);
        updateShopChrome(state.make, state.cat);
        updateFilterUrl(state.make, state.cat);
    };

    syncPills();
    renderGrid(state.make, state.cat);
    updateShopChrome(state.make, state.cat);
    updateFilterUrl(state.make, state.cat);

    delegate('click', '.fpill', (e, pill) => {
        e.preventDefault();
        const { make = state.make, cat = state.cat } = pill.dataset;
        setState({ make, cat });
    });

    if (globalThis.location.hash === '#catalog-filters') {
        const anchor = $('#catalog-filters');
        if (anchor) requestAnimationFrame(() => anchor.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
}

// In-card thumbnail strip — swaps the hero image when clicked.
export function initThumbStrip() {
    delegate('click', '.pcard-thumb', (e, btn) => {
        e.preventDefault();
        const card = btn.closest('.pcard');
        const wrap = card?.querySelector('.pcard-img-wrap');
        const hero = wrap?.querySelector('.pcard-hero-img');
        const enc = card?.dataset.photosEnc;
        if (!hero || !enc) return;

        let urls;
        try { urls = JSON.parse(decodeURIComponent(enc)); } catch { return; }

        const idx = Number.parseInt(btn.dataset.idx, 10);
        if (Number.isNaN(idx) || !urls[idx]) return;

        hero.src = urls[idx];
        card.querySelectorAll('.pcard-thumb').forEach((b, i) => {
            const on = i === idx;
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-selected', on ? 'true' : 'false');
            b.setAttribute('tabindex', on ? '0' : '-1');
        });
    });
}