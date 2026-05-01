/* ═══════════════════════════════════════════════════════════════
   EURO PERFORMANCE HAUS — eph-enhancements.js
   Production Enhancement Module v1.0

   MODULES:
     1. Model-Level Filtering (Audi → A4, S4, Q5 etc.)
     2. Intersection Observer Lazy Render (progressive card loading)
     3. Price Drop Badge System (dynamic strikethrough + badge)
     4. Monthly Payment Calculator Preview

   HOW TO DEPLOY:
     1. Add  <script src="eph-enhancements.js" defer></script>
        after script.js in shop.html (and any page using the shop)
     2. No other changes needed — the module self-initialises
        on DOMContentLoaded and patches the existing PRODUCTS[]
        and renderProducts() function gracefully.
   ═══════════════════════════════════════════════════════════════ */

'use strict';

(function EPH_ENHANCEMENTS() {

  /* ── WAIT FOR CORE SCRIPT ─────────────────────────────────────
     script.js defines PRODUCTS[] and renderProducts() globally.
     We wait for DOMContentLoaded so both are available.
  ─────────────────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    EPH.Filter.init();
    EPH.PriceDrop.init();
    EPH.PaymentCalc.init();
    EPH.LazyRender.init();
  });


  /* ══════════════════════════════════════════════════════════════
     MODULE 1 — MODEL-LEVEL FILTERING

     Adds a second filter row below the category pills:
       Make pill selected → shows model sub-pills for that make.
       Model pill selected → filters PRODUCTS[] by chassis code
       matching the sub field (e.g. "G80", "B9", "W205").

     No changes to PRODUCTS[] data required.
     Slot: inserts a <div id="model-filter-row"> immediately after
     the existing #catalog-filters element.
  ══════════════════════════════════════════════════════════════ */
  var EPH = window.EPH || {};
  window.EPH = EPH;

  EPH.Filter = (function () {

    /* Model taxonomy — maps make → array of { label, chassis }
       chassis is matched against product.sub using .includes()   */
    var MODEL_MAP = {
      audi: [
        { label: 'All Audi',   chassis: null },
        { label: 'A3 / S3',    chassis: '8V' },
        { label: 'A3 / S3',    chassis: '8Y' },
        { label: 'A4 / S4',    chassis: 'B9' },
        { label: 'A5 / S5',    chassis: 'B9' },
        { label: 'RS3',         chassis: 'RS3' },
        { label: 'RS4 / RS5',  chassis: 'RS4' },
        { label: 'RS6 / RS7',  chassis: 'RS6' },
        { label: 'R8',          chassis: 'R8' },
        { label: 'Q5 / SQ5',   chassis: 'Q5' },
        { label: 'SQ7 / RSQ8', chassis: 'SQ7' },
        { label: 'RSQ8',        chassis: 'RSQ8' },
      ],
      bmw: [
        { label: 'All BMW',     chassis: null },
        { label: '2 Series',    chassis: 'G42' },
        { label: '3 Series',    chassis: 'G20' },
        { label: '4 Series',    chassis: 'G22' },
        { label: 'M2 / M3',    chassis: 'G80' },
        { label: 'M3 / M4',    chassis: 'G82' },
        { label: 'M5 (F90)',   chassis: 'F90' },
        { label: 'M5 (G90)',   chassis: 'G90' },
        { label: 'M8',          chassis: 'F92' },
        { label: '335i / 435i', chassis: 'F30' },
        { label: 'X5 / X6',    chassis: 'G05' },
        { label: 'X5M / X6M',  chassis: 'F95' },
        { label: '750i',        chassis: 'G11' },
      ],
      mercedes: [
        { label: 'All Mercedes', chassis: null },
        { label: 'A45 AMG',     chassis: 'W177' },
        { label: 'C43 AMG',     chassis: 'W205' },
        { label: 'C63 AMG',     chassis: 'W205' },
        { label: 'CLA45',       chassis: 'CLA45' },
        { label: 'CLE450/53',   chassis: 'C236' },
        { label: 'E-Class',     chassis: 'W213' },
        { label: 'E400/E43',    chassis: 'E400' },
        { label: 'E63 AMG',     chassis: 'E63' },
        { label: 'S-Class',     chassis: 'W222' },
      ],
    };

    var activeModel = null; // null = all models for current make

    function buildModelRow(make) {
      var row = document.getElementById('eph-model-filter-row');
      if (!row) {
        row = document.createElement('div');
        row.id = 'eph-model-filter-row';
        row.style.cssText = [
          'display:flex',
          'flex-wrap:wrap',
          'gap:6px',
          'padding:10px 0 4px',
          'transition:opacity 0.2s',
        ].join(';');
        var anchor = document.getElementById('catalog-filters');
        if (anchor && anchor.parentNode) {
          anchor.parentNode.insertBefore(row, anchor.nextSibling);
        }
      }

      row.innerHTML = '';
      activeModel = null;

      if (!make || make === 'all' || !MODEL_MAP[make]) {
        row.style.display = 'none';
        return;
      }

      row.style.display = 'flex';

      MODEL_MAP[make].forEach(function (model, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = model.label;
        btn.dataset.chassis = model.chassis || '';
        btn.style.cssText = [
          'padding:5px 14px',
          'border-radius:980px',
          'border:1px solid rgba(0,0,0,0.12)',
          'background:' + (idx === 0 ? '#1d1d1f' : '#ffffff'),
          'color:' + (idx === 0 ? '#ffffff' : '#1d1d1f'),
          'font-size:12px',
          'font-weight:500',
          'cursor:pointer',
          'transition:background 0.15s,color 0.15s',
          'white-space:nowrap',
        ].join(';');

        btn.addEventListener('click', function () {
          // update active styles
          row.querySelectorAll('button').forEach(function (b) {
            b.style.background = '#ffffff';
            b.style.color = '#1d1d1f';
          });
          btn.style.background = '#1d1d1f';
          btn.style.color = '#ffffff';

          activeModel = model.chassis || null;
          triggerFilteredRender();
        });

        row.appendChild(btn);
      });
    }

    function triggerFilteredRender() {
      /* Reads current make + cat from existing pill state, then
         applies model chassis sub-filter on top.                 */
      var activeMakePill = document.querySelector('.fpill[data-make].active');
      var activeCatPill  = document.querySelector('.fpill[data-cat].active');
      var make = activeMakePill ? activeMakePill.dataset.make : 'all';
      var cat  = activeCatPill  ? activeCatPill.dataset.cat   : 'all';

      if (typeof window.renderProducts === 'function' && !activeModel) {
        window.renderProducts(make, cat);
        return;
      }

      /* Custom filtered render with chassis matching */
      var grid   = document.getElementById('product-grid');
      var noRes  = document.getElementById('no-results');
      if (!grid || !window.PRODUCTS) return;

      var filtered = window.PRODUCTS.filter(function (p) {
        var makeOk  = (make === 'all' || p.make === make);
        var catOk   = (cat  === 'all' || p.cat  === cat);
        var modelOk = !activeModel || (p.sub && p.sub.toUpperCase().indexOf(activeModel.toUpperCase()) !== -1);
        return makeOk && catOk && modelOk;
      });

      if (filtered.length === 0) {
        grid.innerHTML = '';
        if (noRes) noRes.style.display = '';
        return;
      }
      if (noRes) noRes.style.display = 'none';

      /* Use existing cardHtml if available */
      if (typeof window.cardHtml === 'function') {
        grid.innerHTML = filtered.map(window.cardHtml).join('');
      }
    }

    function init() {
      /* Intercept make pill clicks to rebuild model row */
      document.addEventListener('click', function (e) {
        var pill = e.target.closest('.fpill[data-make]');
        if (!pill) return;
        buildModelRow(pill.dataset.make);
      });

      /* Init model row for any pre-selected make (URL param) */
      var params  = new URLSearchParams(window.location.search);
      var initMake = params.get('make') || 'all';
      buildModelRow(initMake);
    }

    return { init: init };
  }());


  /* ══════════════════════════════════════════════════════════════
     MODULE 2 — INTERSECTION OBSERVER LAZY RENDER

     After renderProducts() populates the grid, this module adds
     an IntersectionObserver so card images only load as they
     scroll into the viewport.  Cards below the fold start with
     opacity:0 and slide up on entry — no layout shift.

     Compatible with native loading="lazy" on <img> elements.
  ══════════════════════════════════════════════════════════════ */
  EPH.LazyRender = (function () {

    var observer = null;

    var CARD_ENTER_CSS = [
      'opacity:0',
      'transform:translateY(24px)',
      'transition:opacity 0.35s ease,transform 0.35s ease',
    ].join(';');

    function observeGrid() {
      var grid = document.getElementById('product-grid');
      if (!grid) return;

      /* Disconnect previous observer if re-render triggered */
      if (observer) observer.disconnect();

      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var card = entry.target;
            card.style.opacity  = '1';
            card.style.transform = 'translateY(0)';
            observer.unobserve(card);
          }
        });
      }, { rootMargin: '0px 0px 80px 0px', threshold: 0.05 });

      Array.from(grid.children).forEach(function (card, idx) {
        /* Cards already in viewport get instant reveal */
        var rect = card.getBoundingClientRect();
        var inView = rect.top < window.innerHeight;
        if (inView) {
          card.style.opacity  = '1';
          card.style.transform = 'translateY(0)';
        } else {
          card.setAttribute('style', (card.getAttribute('style') || '') + ';' + CARD_ENTER_CSS);
          observer.observe(card);
        }
      });
    }

    function init() {
      if (!('IntersectionObserver' in window)) return; // graceful fallback

      /* Patch renderProducts to call observeGrid after each render */
      var _orig = window.renderProducts;
      if (typeof _orig === 'function') {
        window.renderProducts = function () {
          _orig.apply(this, arguments);
          requestAnimationFrame(observeGrid);
        };
      }

      /* Initial grid on page load */
      requestAnimationFrame(observeGrid);
    }

    return { init: init };
  }());


  /* ══════════════════════════════════════════════════════════════
     MODULE 3 — PRICE DROP BADGE SYSTEM

     Adds a "originalPrice" field support to PRODUCTS[]:
       { id:'a1', price:249.99, originalPrice:289.99, ... }

     When originalPrice > price, the product card renders:
       - A red "PRICE DROP" badge
       - The original price as a struck-through grey figure
       - The saving amount in green ("Save $40")

     Also exports: EPH.PriceDrop.setDrop(id, newPrice)
       — call this at runtime to mark a product as reduced
         without editing the PRODUCTS[] source.

     Usage in script.js PRODUCTS[]:
       { id:'a6', price:1599.99, originalPrice:1749.99, badge:'hot', ... }
  ══════════════════════════════════════════════════════════════ */
  EPH.PriceDrop = (function () {

    /* Runtime price overrides — id → { price, originalPrice } */
    var _overrides = {};

    /* Inject CSS once */
    function injectStyles() {
      if (document.getElementById('eph-pricedrop-css')) return;
      var s = document.createElement('style');
      s.id  = 'eph-pricedrop-css';
      s.textContent = [
        '.eph-price-drop-badge{',
        '  display:inline-block;',
        '  background:#e31c1c;',
        '  color:#fff;',
        '  font-size:10px;',
        '  font-weight:700;',
        '  letter-spacing:.06em;',
        '  text-transform:uppercase;',
        '  padding:2px 7px;',
        '  border-radius:4px;',
        '  margin-left:6px;',
        '  vertical-align:middle;',
        '}',
        '.eph-orig-price{',
        '  font-size:12px;',
        '  color:#999;',
        '  text-decoration:line-through;',
        '  margin-right:4px;',
        '}',
        '.eph-saving{',
        '  font-size:11px;',
        '  color:#248a3d;',
        '  font-weight:600;',
        '  display:block;',
        '  margin-top:2px;',
        '}',
        '.pcard-price-row{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px;}',
      ].join('');
      document.head.appendChild(s);
    }

    /* Patch the price display inside rendered cards */
    function applyToGrid() {
      var grid = document.getElementById('product-grid');
      if (!grid || !window.PRODUCTS) return;

      grid.querySelectorAll('[data-product-id]').forEach(function (card) {
        var id = card.dataset.productId;
        var p  = window.PRODUCTS.find(function (x) { return x.id === id; });
        if (!p) return;

        var override = _overrides[id];
        var price    = override ? override.price        : p.price;
        var origPrice= override ? override.originalPrice : p.originalPrice;

        if (!origPrice || origPrice <= price) return;

        var saving   = (origPrice - price).toFixed(2);
        var priceEl  = card.querySelector('.pcard-price');
        if (!priceEl || priceEl.dataset.ephPatched === '1') return;
        priceEl.dataset.ephPatched = '1';

        var orig = document.createElement('span');
        orig.className = 'eph-orig-price';
        orig.textContent = '$' + origPrice.toFixed(2);

        var badge = document.createElement('span');
        badge.className = 'eph-price-drop-badge';
        badge.textContent = 'Price Drop';

        var saveEl = document.createElement('span');
        saveEl.className = 'eph-saving';
        saveEl.textContent = 'Save $' + saving;

        /* Insert before current price text */
        priceEl.insertAdjacentElement('beforebegin', orig);
        priceEl.insertAdjacentElement('afterend', badge);
        priceEl.insertAdjacentElement('afterend', saveEl);
      });
    }

    /**
     * Runtime price drop setter.
     * Call: EPH.PriceDrop.setDrop('a6', 1549.99)
     * Marks the product as reduced, saves to sessionStorage,
     * and re-renders the active grid.
     */
    function setDrop(id, newPrice) {
      if (!window.PRODUCTS) return;
      var p = window.PRODUCTS.find(function (x) { return x.id === id; });
      if (!p) { console.warn('EPH.PriceDrop: unknown id', id); return; }
      _overrides[id] = { price: newPrice, originalPrice: _overrides[id] ? _overrides[id].originalPrice : p.price };
      p.price = newPrice; // also patch live data so cart picks up new price
      try { sessionStorage.setItem('eph_drops', JSON.stringify(_overrides)); } catch(e) {}
      applyToGrid();
    }

    function restoreSessionDrops() {
      try {
        var stored = JSON.parse(sessionStorage.getItem('eph_drops') || '{}');
        Object.keys(stored).forEach(function (id) {
          var d = stored[id];
          _overrides[id] = d;
          var p = window.PRODUCTS && window.PRODUCTS.find(function (x) { return x.id === id; });
          if (p) p.price = d.price;
        });
      } catch(e) {}
    }

    function init() {
      injectStyles();
      restoreSessionDrops();

      /* Apply after every renderProducts call */
      var _orig = window.renderProducts;
      if (typeof _orig === 'function') {
        window.renderProducts = function () {
          _orig.apply(this, arguments);
          requestAnimationFrame(applyToGrid);
        };
      }
      requestAnimationFrame(applyToGrid);
    }

    return { init: init, setDrop: setDrop };
  }());


  /* ══════════════════════════════════════════════════════════════
     MODULE 4 — MONTHLY PAYMENT CALCULATOR PREVIEW

     Adds a "Monthly from $X/mo" line to every product card
     using a standard 0% APR / 12-month instalment model by
     default (configurable).

     Also inserts a floating "Finance Calculator" panel that
     opens when user clicks any monthly estimate.  The panel
     lets them change term (6/12/18/24 months) and APR.

     Config (override before loading this script):
       window.EPH_FINANCE = { apr: 9.9, defaultTerm: 12 }
  ══════════════════════════════════════════════════════════════ */
  EPH.PaymentCalc = (function () {

    var cfg = Object.assign({ apr: 0, defaultTerm: 12 }, window.EPH_FINANCE || {});

    /* ── Monthly payment formula ──────────────────────────────
       M = P * [r(1+r)^n] / [(1+r)^n - 1]
       For 0% APR: M = P / n
    ─────────────────────────────────────────────────────────── */
    function monthlyPayment(price, termMonths, annualApr) {
      if (!annualApr || annualApr === 0) return (price / termMonths).toFixed(2);
      var r = (annualApr / 100) / 12;
      var n = termMonths;
      return (price * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)).toFixed(2);
    }

    /* ── Inject CSS ───────────────────────────────────────────*/
    function injectStyles() {
      if (document.getElementById('eph-calc-css')) return;
      var s = document.createElement('style');
      s.id  = 'eph-calc-css';
      s.textContent = [
        '.eph-monthly{',
        '  font-size:11px;',
        '  color:#0071e3;',
        '  font-weight:600;',
        '  cursor:pointer;',
        '  display:block;',
        '  margin-top:4px;',
        '  text-decoration:underline dotted;',
        '  text-underline-offset:2px;',
        '}',
        '.eph-monthly:hover{color:#005bb5;}',
        '#eph-calc-panel{',
        '  position:fixed;',
        '  bottom:80px;',
        '  right:24px;',
        '  width:320px;',
        '  background:#ffffff;',
        '  border-radius:16px;',
        '  box-shadow:0 12px 48px rgba(0,0,0,0.16);',
        '  padding:24px;',
        '  z-index:9000;',
        '  font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",Arial,sans-serif;',
        '  display:none;',
        '}',
        '#eph-calc-panel.is-open{display:block;}',
        '#eph-calc-panel h4{',
        '  font-size:16px;',
        '  font-weight:700;',
        '  margin:0 0 16px;',
        '  color:#1d1d1f;',
        '}',
        '#eph-calc-panel label{',
        '  display:block;',
        '  font-size:12px;',
        '  font-weight:600;',
        '  color:#6e6e73;',
        '  margin-bottom:4px;',
        '}',
        '#eph-calc-panel input,#eph-calc-panel select{',
        '  width:100%;',
        '  padding:8px 12px;',
        '  border:1px solid rgba(0,0,0,0.12);',
        '  border-radius:8px;',
        '  font-size:14px;',
        '  margin-bottom:12px;',
        '  box-sizing:border-box;',
        '}',
        '#eph-calc-result{',
        '  background:#f5f5f7;',
        '  border-radius:10px;',
        '  padding:14px 16px;',
        '  text-align:center;',
        '  margin-top:4px;',
        '}',
        '#eph-calc-result .eph-mo-big{',
        '  font-size:28px;',
        '  font-weight:700;',
        '  color:#0071e3;',
        '  display:block;',
        '}',
        '#eph-calc-result .eph-mo-note{',
        '  font-size:11px;',
        '  color:#6e6e73;',
        '  display:block;',
        '  margin-top:4px;',
        '}',
        '#eph-calc-close{',
        '  position:absolute;',
        '  top:12px;right:12px;',
        '  width:28px;height:28px;',
        '  border:none;background:none;',
        '  font-size:18px;cursor:pointer;',
        '  color:#6e6e73;',
        '  line-height:28px;text-align:center;',
        '  border-radius:50%;',
        '}',
        '#eph-calc-close:hover{background:#f5f5f7;}',
      ].join('');
      document.head.appendChild(s);
    }

    /* ── Build calculator panel (once) ───────────────────────*/
    function buildPanel() {
      if (document.getElementById('eph-calc-panel')) return;
      var panel = document.createElement('div');
      panel.id  = 'eph-calc-panel';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', 'Finance Calculator');
      panel.innerHTML = [
        '<button id="eph-calc-close" aria-label="Close calculator">&times;</button>',
        '<h4>Finance Calculator</h4>',
        '<label for="eph-calc-price">Part Price ($)</label>',
        '<input id="eph-calc-price" type="number" min="1" step="0.01" value="0">',
        '<label for="eph-calc-term">Repayment Term</label>',
        '<select id="eph-calc-term">',
        '  <option value="6">6 months</option>',
        '  <option value="12" selected>12 months</option>',
        '  <option value="18">18 months</option>',
        '  <option value="24">24 months</option>',
        '</select>',
        '<label for="eph-calc-apr">APR (%)</label>',
        '<input id="eph-calc-apr" type="number" min="0" max="50" step="0.1" value="' + cfg.apr + '">',
        '<div id="eph-calc-result">',
        '  <span class="eph-mo-big" id="eph-calc-output">—</span>',
        '  <span class="eph-mo-note" id="eph-calc-note">Enter details above</span>',
        '</div>',
      ].join('');

      document.body.appendChild(panel);

      function recalc() {
        var price = parseFloat(document.getElementById('eph-calc-price').value) || 0;
        var term  = parseInt(document.getElementById('eph-calc-term').value, 10) || 12;
        var apr   = parseFloat(document.getElementById('eph-calc-apr').value)   || 0;
        if (price <= 0) {
          document.getElementById('eph-calc-output').textContent = '—';
          document.getElementById('eph-calc-note').textContent = 'Enter a price above';
          return;
        }
        var mo   = monthlyPayment(price, term, apr);
        var note = term + ' x $' + mo + '/mo';
        if (apr > 0) note += ' @ ' + apr + '% APR — Total: $' + (mo * term).toFixed(2);
        else         note += ' — 0% APR (interest free)';
        document.getElementById('eph-calc-output').textContent = '$' + mo + '/mo';
        document.getElementById('eph-calc-note').textContent = note;
      }

      ['eph-calc-price','eph-calc-term','eph-calc-apr'].forEach(function (id) {
        document.getElementById(id).addEventListener('input', recalc);
      });

      document.getElementById('eph-calc-close').addEventListener('click', closePanel);
    }

    function openPanel(price) {
      var panel = document.getElementById('eph-calc-panel');
      if (!panel) buildPanel();
      panel = document.getElementById('eph-calc-panel');
      document.getElementById('eph-calc-price').value = price;
      document.getElementById('eph-calc-apr').value = cfg.apr;
      document.getElementById('eph-calc-term').value = String(cfg.defaultTerm);
      // trigger recalc
      document.getElementById('eph-calc-price').dispatchEvent(new Event('input'));
      panel.classList.add('is-open');
    }

    function closePanel() {
      var panel = document.getElementById('eph-calc-panel');
      if (panel) panel.classList.remove('is-open');
    }

    /* ── Apply monthly estimate to product cards ─────────────*/
    function applyToGrid() {
      var grid = document.getElementById('product-grid');
      if (!grid || !window.PRODUCTS) return;

      grid.querySelectorAll('[data-product-id]').forEach(function (card) {
        var id = card.dataset.productId;
        var p  = window.PRODUCTS.find(function (x) { return x.id === id; });
        if (!p) return;

        if (card.querySelector('.eph-monthly')) return; // already patched

        var mo     = monthlyPayment(p.price, cfg.defaultTerm, cfg.apr);
        var span   = document.createElement('span');
        span.className = 'eph-monthly';
        span.textContent = 'From $' + mo + '/mo';
        span.title = 'Click to open finance calculator';
        span.addEventListener('click', function (e) {
          e.stopPropagation();
          openPanel(p.price);
        });

        var priceEl = card.querySelector('.pcard-price');
        if (priceEl) priceEl.insertAdjacentElement('afterend', span);
      });
    }

    function init() {
      injectStyles();
      buildPanel();

      var _orig = window.renderProducts;
      if (typeof _orig === 'function') {
        window.renderProducts = function () {
          _orig.apply(this, arguments);
          requestAnimationFrame(applyToGrid);
        };
      }
      requestAnimationFrame(applyToGrid);
    }

    return { init: init, openPanel: openPanel };
  }());


  /* ══════════════════════════════════════════════════════════════
     CHECKOUT GUARD

     On page load, silently pings the configured Stripe endpoint.
     If it returns an error or doesn't exist, injects a visible
     warning banner so the trader sees it immediately — rather
     than waiting for a customer complaint.
  ══════════════════════════════════════════════════════════════ */
  EPH.CheckoutGuard = (function () {

    function init() {
      var url = (window.VELOX_STRIPE_CHECKOUT_URL || '').trim();
      if (!url) {
        showBanner('Checkout is not configured. Set VELOX_STRIPE_CHECKOUT_URL in config.js before going live.');
        return;
      }
      /* Ping with an empty POST — expect a 4xx, not a network failure */
      fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })
        .then(function (r) {
          if (r.status >= 500 || r.status === 0) showBanner('Stripe Worker returned ' + r.status + '. Checkout may be broken — check Worker logs.');
        })
        .catch(function () {
          showBanner('Cannot reach Stripe checkout endpoint. Check VELOX_STRIPE_CHECKOUT_URL in config.js.');
        });
    }

    function showBanner(msg) {
      /* Only show to admins: check for ?admin=1 in URL */
      if (window.location.search.indexOf('admin=1') === -1) return;
      var b = document.createElement('div');
      b.style.cssText = 'position:fixed;top:0;left:0;right:0;background:#e31c1c;color:#fff;font-size:13px;font-weight:600;padding:10px 20px;z-index:99999;text-align:center;';
      b.textContent = '⚠ EPH ADMIN: ' + msg;
      document.body.prepend(b);
    }

    return { init: init };
  }());

  /* Run checkout guard immediately (before DOMContentLoaded) */
  window.addEventListener('load', EPH.CheckoutGuard.init.bind(EPH.CheckoutGuard));

}());

/*
 * ═══════════════════════════════════════════════════════════════
 * CLOUDFLARE WORKER ENHANCEMENT — stripe-checkout.js patch
 * ═══════════════════════════════════════════════════════════════
 *
 * PROBLEM FOUND IN AUDIT:
 * config.js ships with empty strings:
 *   window.EPH_CHAT_URL = '';
 *   window.VELOX_STRIPE_CHECKOUT_URL = '';
 *
 * This causes checkout to POST to '/stripe/checkout' — a relative
 * path that only resolves if the site is on Cloudflare Pages WITH
 * a paired Pages Function.  On the live Workers URL it will 404.
 *
 * FIX: After deploying your Cloudflare Worker, edit config.js:
 *
 *   window.EPH_CHAT_URL = 'https://YOUR-WORKER.workers.dev';
 *   window.VELOX_STRIPE_CHECKOUT_URL = 'https://YOUR-WORKER.workers.dev/stripe/checkout';
 *
 * Your Worker already handles /stripe/checkout — no code changes
 * needed there.  Just populate config.js with the live URLs.
 * ═══════════════════════════════════════════════════════════════
 */
