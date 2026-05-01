// Product image lightbox: open from any .pcard, navigate, close.
// Single instance, lazily mounted.
import { $ } from '../core/dom.js';

const HOST_PARAMS = {
    'images.unsplash.com': { w: '1600', auto: 'format', fit: 'max', q: '88' },
    'images.pexels.com': { w: '1400', auto: 'compress', cs: 'tinysrgb' },
};

function hiResUrl(url) {
    try {
        const u = new URL(url, globalThis.location.href);
        const params = HOST_PARAMS[u.hostname];
        if (!params) return url;
        Object.entries(params).forEach(([k, v]) => u.searchParams.set(k, v));
        return u.toString();
    } catch { return url; }
}

const TPL = `
  <div class="img-lightbox-backdrop" data-close="1"></div>
  <div class="img-lightbox-panel">
    <button type="button" class="img-lightbox-close" data-close="1" aria-label="Close preview">&times;</button>
    <div class="img-lightbox-view">
      <button type="button" class="img-lightbox-nav img-lightbox-prev" id="img-lightbox-prev" aria-label="Previous photo">&lsaquo;</button>
      <img class="img-lightbox-img" id="img-lightbox-img" src="" alt="">
      <button type="button" class="img-lightbox-nav img-lightbox-next" id="img-lightbox-next" aria-label="Next photo">&rsaquo;</button>
    </div>
    <div class="img-lightbox-thumbs" id="img-lightbox-thumbs" hidden></div>
    <p class="img-lightbox-count" id="img-lightbox-count" hidden></p>
    <div class="img-lightbox-meta">
      <span class="img-lightbox-make" id="img-lightbox-make"></span>
      <h3 class="img-lightbox-title" id="img-lightbox-title"></h3>
      <p class="img-lightbox-sub" id="img-lightbox-sub"></p>
    </div>
  </div>`;

class Lightbox {
    constructor() {
        this.urls = [];
        this.idx = 0;
        this.returnFocus = null;

        this.root = document.createElement('div');
        this.root.id = 'img-lightbox';
        this.root.className = 'img-lightbox';
        this.root.setAttribute('role', 'dialog');
        this.root.setAttribute('aria-modal', 'true');
        this.root.setAttribute('aria-hidden', 'true');
        this.root.innerHTML = TPL;
        document.body.appendChild(this.root);

        this.imgEl = $('#img-lightbox-img', this.root);
        this.thumbs = $('#img-lightbox-thumbs', this.root);
        this.countEl = $('#img-lightbox-count', this.root);
        this.prevBtn = $('#img-lightbox-prev', this.root);
        this.nextBtn = $('#img-lightbox-next', this.root);

        this._wireEvents();
    }

    _wireEvents() {
        this.root.addEventListener('click', (e) => {
            if (e.target.dataset.close) this.close();
            const t = e.target.closest('[data-lb-idx]');
            if (t) {
                const j = Number.parseInt(t.dataset.lbIdx, 10);
                if (!Number.isNaN(j)) this.show(j);
            }
        });

        this.prevBtn?.addEventListener('click', (e) => { e.stopPropagation(); this.show(this.idx - 1); });
        this.nextBtn?.addEventListener('click', (e) => { e.stopPropagation(); this.show(this.idx + 1); });

        document.addEventListener('keydown', (e) => {
            if (!this.root.classList.contains('is-open')) return;
            if (e.key === 'Escape') this.close();
            if (this.urls.length > 1 && e.key === 'ArrowLeft') { e.preventDefault(); this.show(this.idx - 1); }
            if (this.urls.length > 1 && e.key === 'ArrowRight') { e.preventDefault(); this.show(this.idx + 1); }
        });

        document.addEventListener('click', (e) => {
            const wrap = e.target.closest('.pcard-img-wrap');
            if (!wrap || e.target.closest('button')) return;
            this.openFromCard(wrap.closest('.pcard'));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            if (e.target.closest('.btn-add')) return;
            const wrap = e.target.closest('.pcard-img-wrap');
            if (!wrap) return;
            e.preventDefault();
            this.openFromCard(wrap.closest('.pcard'));
        });
    }

    _renderThumbs() {
        if (this.urls.length <= 1) {
            this.thumbs.innerHTML = '';
            this.thumbs.hidden = true;
            this.countEl.hidden = true;
            this.prevBtn.style.visibility = 'hidden';
            this.nextBtn.style.visibility = 'hidden';
            return;
        }
        this.thumbs.hidden = false;
        this.countEl.hidden = false;
        this.countEl.textContent = `Photo ${this.idx + 1} of ${this.urls.length}`;
        this.prevBtn.style.visibility = 'visible';
        this.nextBtn.style.visibility = 'visible';
        this.thumbs.innerHTML = this.urls.map((url, i) => {
            const sep = url.includes('?') ? '&' : '?';
            const t = `${url}${sep}w=120&auto=format&fit=crop&q=80`;
            return `<button type="button" class="img-lightbox-thumb${i === this.idx ? ' is-active' : ''}" data-lb-idx="${i}" aria-label="Photo ${i + 1}"><img src="${t}" alt=""></button>`;
        }).join('');
    }

    show(i) {
        if (!this.urls.length) return;
        this.idx = (i + this.urls.length) % this.urls.length;
        this.imgEl.src = hiResUrl(this.urls[this.idx]);
        this._renderThumbs();
    }

    openFromCard(card) {
        if (!card) return;
        const im = card.querySelector('.pcard-img-wrap .pcard-hero-img') || card.querySelector('.pcard-img-wrap img');
        if (!im || !this.imgEl) return;

        this.returnFocus = document.activeElement;

        const enc = card.dataset.photosEnc;
        try { this.urls = enc ? JSON.parse(decodeURIComponent(enc)) : []; }
        catch { this.urls = []; }
        if (!this.urls.length) this.urls = [im.currentSrc || im.src];

        this.idx = 0;
        const activeThumb = card.querySelector('.pcard-thumb.is-active');
        if (activeThumb) {
            const ix = Number.parseInt(activeThumb.dataset.idx, 10);
            if (!Number.isNaN(ix) && ix >= 0 && ix < this.urls.length) this.idx = ix;
        }

        this.imgEl.src = hiResUrl(this.urls[this.idx]);
        this.imgEl.alt = im.alt || '';
        $('#img-lightbox-make', this.root).textContent = card.querySelector('.pcard-make')?.textContent ?? '';
        $('#img-lightbox-title', this.root).textContent = card.querySelector('.pcard-name')?.textContent ?? '';
        $('#img-lightbox-sub', this.root).textContent = card.querySelector('.pcard-sub')?.textContent ?? '';

        this._renderThumbs();
        this.root.classList.add('is-open');
        this.root.setAttribute('aria-hidden', 'false');
        document.body.classList.add('lightbox-open');
        this.root.querySelector('.img-lightbox-close').focus();
    }

    close() {
        this.root.classList.remove('is-open');
        this.root.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('lightbox-open');
        this.imgEl?.removeAttribute('src');
        this.urls = [];
        this.idx = 0;
        if (this.returnFocus?.focus) {
            try { this.returnFocus.focus(); } catch { /* ignore */ }
        }
        this.returnFocus = null;
    }
}

let instance = null;
export function init() {
    if (instance || document.getElementById('img-lightbox')) return;
    instance = new Lightbox();
}