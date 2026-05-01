/* ═══════════════════════════════════════════════
   VELOX STEER — script.js v3
   GCA-style products · Cart · Filters · Toast
   ═══════════════════════════════════════════════ */

'use strict';

/* ─── IMAGE LIBRARY ───────────────────────────────
   Each brand uses its own set of verified car images.
   Product images show the relevant part area.
   ─────────────────────────────────────────────── */
var IMG = {
  /* Audi — RS3/RS4/RS5/S4 */
  audi_front:   'https://images.unsplash.com/photo-1607853202751-c2f67466ba34?w=600&auto=format&fit=crop&q=80',
  audi_side:    'https://images.unsplash.com/photo-1625690180114-5530b1304127?w=600&auto=format&fit=crop&q=80',
  audi_rear:    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&auto=format&fit=crop&q=80',

  /* BMW — M3 G80 / M4 G82 specific */
  bmw_front:    'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&auto=format&fit=crop&q=80',
  bmw_side:     'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&auto=format&fit=crop&q=80',
  bmw_rear:     'https://images.unsplash.com/photo-1558486137-0634dd211be0?w=600&auto=format&fit=crop&q=80',

  /* Mercedes — AMG C63 / E63 */
  merc_front:   'https://images.unsplash.com/photo-1617814076668-52af07462e3c?w=600&auto=format&fit=crop&q=80',
  merc_side:    'https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=600&auto=format&fit=crop&q=80',
  merc_rear:    'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=600&auto=format&fit=crop&q=80',

  /* Part-type images */
  exhaust:      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80',
  carbon:       'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80',
  intake:       'https://images.unsplash.com/photo-1540066019607-e5f69323a8dc?w=600&auto=format&fit=crop&q=80',
  wheel:        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&auto=format&fit=crop&q=80'
};

/* ─── PRODUCT CATALOGUE ───────────────────────────
   Categories: grille · carbon · exhaust · downpipe · intake · wheel
   Badges:     bestseller · instock · hot
   Prices match GCA ranges ($99–$2,499)
   ─────────────────────────────────────────────── */
var PRODUCTS = [

  /* ════ AUDI ════ */
  { id:'a1', make:'audi', cat:'grille',   badge:'bestseller', name:'RS Honeycomb Front Grille',         sub:'Fits A4/S4 B9 · 2017–2024',       price:289.99, img:IMG.audi_front },
  { id:'a2', make:'audi', cat:'grille',   badge:'instock',    name:'S-Line Gloss Black Grille',         sub:'Fits A3/S3 8V · 2013–2020',       price:229.99, img:IMG.audi_front },
  { id:'a3', make:'audi', cat:'carbon',   badge:'bestseller', name:'Carbon Fibre Mirror Caps',          sub:'Fits A4/A5/S4/S5 B9 · 2017+',     price:149.99, img:IMG.carbon   },
  { id:'a4', make:'audi', cat:'carbon',   badge:'hot',        name:'Carbon Rear Diffuser',              sub:'Fits RS3 8Y · 2021+',              price:349.99, img:IMG.audi_rear },
  { id:'a5', make:'audi', cat:'carbon',   badge:'instock',    name:'Carbon Trunk Spoiler',              sub:'Fits A5/S5 Coupe B9 · 2017+',     price:279.99, img:IMG.audi_side },
  { id:'a6', make:'audi', cat:'exhaust',  badge:'bestseller', name:'Cat-Back Valved Exhaust',           sub:'Fits S4/S5 3.0T B9 · 2018+',      price:1749.99,img:IMG.exhaust   },
  { id:'a7', make:'audi', cat:'exhaust',  badge:'instock',    name:'Titanium Quad-Tip Exhaust',         sub:'Fits RS3 2.5T 8Y · 2021+',        price:1299.99,img:IMG.exhaust   },
  { id:'a8', make:'audi', cat:'downpipe', badge:'hot',        name:'High-Flow Catted Downpipe',         sub:'Fits S4/S5 3.0T B9 · 2018+',      price:499.99, img:IMG.audi_rear },
  { id:'a9', make:'audi', cat:'downpipe', badge:'instock',    name:'Catless Downpipe',                  sub:'Fits RS3 2.5T 8Y · 2021+ (Race)', price:379.99, img:IMG.audi_rear },
  { id:'a10',make:'audi', cat:'intake',   badge:'bestseller', name:'Cold Air Intake System',            sub:'Fits A4/S4 B9 2.0T/3.0T · 2017+', price:399.99, img:IMG.intake   },
  { id:'a11',make:'audi', cat:'intake',   badge:'instock',    name:'Performance Air Filter Upgrade',    sub:'Fits A3/S3/RS3 8V/8Y',            price:129.99, img:IMG.intake   },
  { id:'a12',make:'audi', cat:'wheel',    badge:'instock',    name:'19" Flow-Forged Alloy Wheels',      sub:'Fits A4/S4/RS4 B9 · Set of 4',    price:1299.99,img:IMG.audi_front},

  /* ════ BMW ════ */
  { id:'b1', make:'bmw',  cat:'grille',   badge:'bestseller', name:'M3 Competition Kidney Grille',      sub:'Fits M3 G80 · M4 G82/G83 · 2021+',price:389.99, img:IMG.bmw_front },
  { id:'b2', make:'bmw',  cat:'grille',   badge:'hot',        name:'M Performance Gloss Black Grille',  sub:'Fits 3 Series G20 · 2019–2024',   price:319.99, img:IMG.bmw_front },
  { id:'b3', make:'bmw',  cat:'carbon',   badge:'bestseller', name:'Carbon Fibre Mirror Caps',          sub:'Fits M3 G80 / M4 G82 · 2021+',   price:169.99, img:IMG.carbon   },
  { id:'b4', make:'bmw',  cat:'carbon',   badge:'instock',    name:'Carbon Rear Boot Spoiler',          sub:'Fits 3 Series G20 / M3 G80',      price:449.99, img:IMG.bmw_rear  },
  { id:'b5', make:'bmw',  cat:'carbon',   badge:'hot',        name:'Carbon Front Splitter Lip',         sub:'Fits M3 G80 / M4 G82 · 2021+',   price:349.99, img:IMG.bmw_front },
  { id:'b6', make:'bmw',  cat:'exhaust',  badge:'bestseller', name:'M3/M4 Valved Cat-Back Exhaust',     sub:'Fits M3 G80 · M4 G82 · S58 3.0T', price:2199.99,img:IMG.exhaust   },
  { id:'b7', make:'bmw',  cat:'exhaust',  badge:'instock',    name:'N55 Titanium Axle-Back Exhaust',    sub:'Fits 335i/435i F30/F32 · 2012–18', price:899.99, img:IMG.exhaust   },
  { id:'b8', make:'bmw',  cat:'downpipe', badge:'bestseller', name:'S58 High-Flow Catted Downpipes',    sub:'Fits M3 G80 / M4 G82 · 2021+',   price:749.99, img:IMG.bmw_rear  },
  { id:'b9', make:'bmw',  cat:'downpipe', badge:'instock',    name:'N55 Catless Downpipe',              sub:'Fits 335i/435i F-Chassis (Race)', price:449.99, img:IMG.bmw_rear  },
  { id:'b10',make:'bmw',  cat:'intake',   badge:'hot',        name:'S58 Cold Air Intake System',        sub:'Fits M3 G80 / M4 G82 · 2021+',   price:699.99, img:IMG.intake   },
  { id:'b11',make:'bmw',  cat:'intake',   badge:'instock',    name:'N55 Performance Intake',            sub:'Fits 335i/435i/M235i F-Chassis',  price:399.99, img:IMG.intake   },
  { id:'b12',make:'bmw',  cat:'wheel',    badge:'instock',    name:'19" Forged Alloy Wheels — Set of 4',sub:'Fits M3 G80 / M4 G82',           price:1799.99,img:IMG.bmw_side  },

  /* ════ MERCEDES ════ */
  { id:'m1', make:'mercedes', cat:'grille',   badge:'bestseller', name:'AMG Panamericana Front Grille',   sub:'Fits C63 AMG W205 · 2015–2021',   price:469.99, img:IMG.merc_front },
  { id:'m2', make:'mercedes', cat:'grille',   badge:'hot',        name:'E63 AMG Diamond Radiator Grille', sub:'Fits E-Class W213 · 2016–2023',   price:429.99, img:IMG.merc_front },
  { id:'m3', make:'mercedes', cat:'carbon',   badge:'bestseller', name:'AMG Carbon Fibre Mirror Caps',    sub:'Fits C/E/S-Class W205/W213/W222', price:189.99, img:IMG.carbon     },
  { id:'m4', make:'mercedes', cat:'carbon',   badge:'instock',    name:'AMG Carbon Rear Diffuser',        sub:'Fits C63 AMG W205 · 2015–2021',   price:549.99, img:IMG.merc_rear  },
  { id:'m5', make:'mercedes', cat:'carbon',   badge:'hot',        name:'AMG Carbon Trunk Spoiler',        sub:'Fits C-Class W206 · 2022+',       price:399.99, img:IMG.merc_rear  },
  { id:'m6', make:'mercedes', cat:'exhaust',  badge:'bestseller', name:'C63 AMG Valved Cat-Back Exhaust', sub:'Fits C63/C63S AMG W205 · M177 V8',price:2499.99,img:IMG.exhaust    },
  { id:'m7', make:'mercedes', cat:'exhaust',  badge:'instock',    name:'A45 AMG Titanium Exhaust Tips',   sub:'Fits A45/A45S AMG W177 · 2019+',  price:299.99, img:IMG.exhaust    },
  { id:'m8', make:'mercedes', cat:'downpipe', badge:'hot',        name:'M177 High-Flow Catted Downpipes', sub:'Fits C63/E63 AMG · M177 V8',      price:899.99, img:IMG.merc_rear  },
  { id:'m9', make:'mercedes', cat:'downpipe', badge:'instock',    name:'M139 Catless Downpipe',           sub:'Fits A45S/CLA45S AMG · 2020+',    price:499.99, img:IMG.merc_rear  },
  { id:'m10',make:'mercedes', cat:'intake',   badge:'bestseller', name:'AMG Cold Air Intake Kit',         sub:'Fits C63 AMG W205 · M177 4.0T',   price:649.99, img:IMG.intake     },
  { id:'m11',make:'mercedes', cat:'intake',   badge:'instock',    name:'A45 AMG Performance Intake',      sub:'Fits A45S AMG W177 · M139 2.0T',  price:449.99, img:IMG.intake     },
  { id:'m12',make:'mercedes', cat:'wheel',    badge:'instock',    name:'19" AMG Alloy Wheels — Set of 4', sub:'Fits C/E Class AMG · W205/W213',  price:1599.99,img:IMG.merc_side  }

];

/* ─── CART ────────────────────────────────────── */
var CART_KEY = 'velox_cart_v3';

function loadCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch(e) { return []; }
}
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

function cartCount() {
  return loadCart().reduce(function(n,i){ return n + i.qty; }, 0);
}
function cartTotal() {
  return loadCart().reduce(function(sum, item) {
    var p = PRODUCTS.find(function(x){ return x.id === item.id; });
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function addToCart(id) {
  var cart = loadCart();
  var idx = cart.findIndex(function(i){ return i.id === id; });
  if (idx > -1) { cart[idx].qty += 1; } else { cart.push({ id:id, qty:1 }); }
  saveCart(cart);
  updateCartBadge();
  renderCartDrawer();
  var p = PRODUCTS.find(function(x){ return x.id === id; });
  if (p) showToast(p.name + ' added to cart');
}

function removeFromCart(id) {
  saveCart(loadCart().filter(function(i){ return i.id !== id; }));
  updateCartBadge();
  renderCartDrawer();
}

function changeQty(id, delta) {
  var cart = loadCart();
  var idx = cart.findIndex(function(i){ return i.id === id; });
  if (idx === -1) return;
  cart[idx].qty = Math.max(1, cart[idx].qty + delta);
  saveCart(cart);
  updateCartBadge();
  renderCartDrawer();
}

window.addToCart     = addToCart;
window.removeFromCart = removeFromCart;
window.changeQty     = changeQty;

function updateCartBadge() {
  var count = cartCount();
  document.querySelectorAll('.cart-badge').forEach(function(el) {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function renderCartDrawer() {
  var cart  = loadCart();
  var body  = document.getElementById('cart-body');
  var foot  = document.getElementById('cart-foot');
  var totEl = document.getElementById('cart-total');
  if (!body) return;

  if (cart.length === 0) {
    body.innerHTML = '<div class="cart-empty"><div class="cart-empty-icon">🛒</div><p>Your cart is empty.</p><a class="btn sm" href="shop.html">Browse Parts</a></div>';
    if (foot) foot.style.display = 'none';
    return;
  }

  body.innerHTML = cart.map(function(item) {
    var p = PRODUCTS.find(function(x){ return x.id === item.id; });
    if (!p) return '';
    return '<div class="cart-item">'
      + '<img class="cart-item-img" src="' + p.img + '" alt="' + p.name + '" loading="lazy">'
      + '<div class="cart-item-info">'
        + '<div class="cart-item-name">' + p.name + '</div>'
        + '<div class="cart-item-sub">' + p.sub + '</div>'
        + '<div class="cart-item-price">$' + (p.price * item.qty).toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2}) + '</div>'
        + '<div class="cart-item-controls">'
          + '<button class="qty-btn" onclick="changeQty(\'' + p.id + '\',-1)">−</button>'
          + '<span class="qty-num">' + item.qty + '</span>'
          + '<button class="qty-btn" onclick="changeQty(\'' + p.id + '\',1)">+</button>'
          + '<button class="cart-remove-btn" onclick="removeFromCart(\'' + p.id + '\')">Remove</button>'
        + '</div>'
      + '</div>'
    + '</div>';
  }).join('');

  if (foot) {
    foot.style.display = '';
    if (totEl) totEl.textContent = '$' + cartTotal().toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
  }
}

function openCart()  {
  var d = document.getElementById('cart-drawer'), o = document.getElementById('cart-overlay');
  if (d) d.classList.add('is-open');
  if (o) o.classList.add('is-visible');
  document.body.classList.add('cart-open');
  renderCartDrawer();
}
function closeCart() {
  var d = document.getElementById('cart-drawer'), o = document.getElementById('cart-overlay');
  if (d) d.classList.remove('is-open');
  if (o) o.classList.remove('is-visible');
  document.body.classList.remove('cart-open');
}

/* ─── TOAST ───────────────────────────────────── */
var _tt = null;
function showToast(msg) {
  var el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(_tt);
  _tt = setTimeout(function(){ el.classList.remove('show'); }, 3000);
}

/* ─── BADGE HTML ──────────────────────────────── */
function badgeHtml(badge) {
  if (!badge) return '';
  var labels = { bestseller:'Best Seller', instock:'In Stock', hot:'High Demand' };
  var classes = { bestseller:'badge-bestseller', instock:'badge-instock', hot:'badge-hot' };
  return '<div class="pcard-badges"><span class="badge ' + (classes[badge]||'') + '">' + (labels[badge]||badge) + '</span></div>';
}

/* ─── PRODUCT CARDS ───────────────────────────── */
function makeName(make) { return make === 'mercedes' ? 'Mercedes' : make.charAt(0).toUpperCase() + make.slice(1); }

function cardHtml(p) {
  return '<div class="pcard" data-make="' + p.make + '" data-cat="' + p.cat + '">'
    + '<div class="pcard-img-wrap">'
      + '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">'
      + badgeHtml(p.badge)
      + '<div class="pcard-quick"><button class="btn-add" onclick="addToCart(\'' + p.id + '\')">Add to Cart</button></div>'
    + '</div>'
    + '<div class="pcard-body">'
      + '<span class="pcard-make">' + makeName(p.make) + '</span>'
      + '<h3 class="pcard-name">' + p.name + '</h3>'
      + '<p class="pcard-sub">' + p.sub + '</p>'
      + '<div class="pcard-foot">'
        + '<span class="pcard-price">$' + p.price.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2}) + '</span>'
        + '<button class="btn-add sm" onclick="addToCart(\'' + p.id + '\')">Add to Cart</button>'
      + '</div>'
    + '</div>'
  + '</div>';
}

function renderProducts(makeFilter, catFilter) {
  var grid = document.getElementById('product-grid');
  var noRes = document.getElementById('no-results');
  if (!grid) return;

  var filtered = PRODUCTS.filter(function(p) {
    return (makeFilter === 'all' || p.make === makeFilter)
        && (catFilter  === 'all' || p.cat  === catFilter);
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (noRes) noRes.style.display = '';
    return;
  }
  if (noRes) noRes.style.display = 'none';
  grid.innerHTML = filtered.map(cardHtml).join('');
}

function renderFeatured() {
  var grid = document.getElementById('featured-grid');
  if (!grid) return;
  var featured = PRODUCTS.filter(function(p){ return p.badge === 'bestseller'; }).slice(0, 4);
  grid.innerHTML = featured.map(cardHtml).join('');
}

/* ─── FILTER PILLS ────────────────────────────── */
function initFilters() {
  var pills = document.querySelectorAll('.fpill');
  if (!pills.length) return;

  var params = new URLSearchParams(window.location.search);
  var activeMake = params.get('make') || 'all';
  var activeCat  = params.get('cat')  || 'all';

  pills.forEach(function(pill) {
    if (pill.dataset.make !== undefined) pill.classList.toggle('active', pill.dataset.make === activeMake);
    if (pill.dataset.cat  !== undefined) pill.classList.toggle('active', pill.dataset.cat  === activeCat);
  });

  renderProducts(activeMake, activeCat);

  pills.forEach(function(pill) {
    pill.addEventListener('click', function() {
      if (pill.dataset.make !== undefined) {
        activeMake = pill.dataset.make;
        document.querySelectorAll('.fpill[data-make]').forEach(function(p){ p.classList.remove('active'); });
        pill.classList.add('active');
      }
      if (pill.dataset.cat !== undefined) {
        activeCat = pill.dataset.cat;
        document.querySelectorAll('.fpill[data-cat]').forEach(function(p){ p.classList.remove('active'); });
        pill.classList.add('active');
      }
      renderProducts(activeMake, activeCat);
    });
  });
}

/* ─── MOBILE NAV ──────────────────────────────── */
function initMobileNav() {
  var toggle = document.getElementById('nav-toggle');
  var nav    = document.getElementById('mobile-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function() {
    var isOpen = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    nav.classList.toggle('is-open', isOpen);
  });

  nav.querySelectorAll('a').forEach(function(a) {
    a.addEventListener('click', function() {
      document.body.classList.remove('nav-open');
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ─── CART BINDINGS ───────────────────────────── */
function initCart() {
  document.querySelectorAll('#cart-btn, #mobile-cart-btn').forEach(function(btn) {
    if (btn) btn.addEventListener('click', openCart);
  });
  var cb = document.getElementById('cart-close');
  if (cb) cb.addEventListener('click', closeCart);
  var ov = document.getElementById('cart-overlay');
  if (ov) ov.addEventListener('click', closeCart);
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeCart(); });
  updateCartBadge();
}

/* ─── CONTACT FORM ────────────────────────────── */
function initContactForm() {
  var form = document.getElementById('contact-form');
  var note = document.getElementById('form-note');
  if (!form) return;

  var msgField = document.getElementById('message');
  var cart = loadCart();
  if (msgField && cart.length > 0 && !msgField.value) {
    var lines = cart.map(function(item) {
      var p = PRODUCTS.find(function(x){ return x.id === item.id; });
      return p ? '• ' + p.name + ' (x' + item.qty + ') — $' + (p.price * item.qty).toLocaleString('en-US', {minimumFractionDigits:2}) : '';
    }).filter(Boolean);
    msgField.value = 'Order inquiry:\n' + lines.join('\n') + '\n\nTotal: $' + cartTotal().toLocaleString('en-US', {minimumFractionDigits:2}) + '\n\nMy car: ';
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    if (note) { note.textContent = '✓ Message sent! We\'ll reply within 24 hours.'; }
    form.reset();
  });
}

/* ─── INIT ────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {
  initCart();
  initMobileNav();
  initFilters();
  renderFeatured();
  initContactForm();
});
