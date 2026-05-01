/* ═══════════════════════════════════════════════════════
   VELOX STEER — script.js v4
   Newsletter · TORQ Chat · Scroll Reveal · Counters
   Cart · Filters · Toast · Mobile Nav · Contact Form
   ═══════════════════════════════════════════════════════ */

'use strict';

/* ─── IMAGE LIBRARY ──────────────────────────────────── */
var IMG = {
  audi_front:   'https://images.unsplash.com/photo-1607853202751-c2f67466ba34?w=600&auto=format&fit=crop&q=80',
  audi_side:    'https://images.unsplash.com/photo-1625690180114-5530b1304127?w=600&auto=format&fit=crop&q=80',
  audi_rear:    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&auto=format&fit=crop&q=80',
  bmw_front:    'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&auto=format&fit=crop&q=80',
  bmw_side:     'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&auto=format&fit=crop&q=80',
  bmw_rear:     'https://images.unsplash.com/photo-1558486137-0634dd211be0?w=600&auto=format&fit=crop&q=80',
  merc_front:   'https://images.unsplash.com/photo-1617814076668-52af07462e3c?w=600&auto=format&fit=crop&q=80',
  merc_side:    'https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=600&auto=format&fit=crop&q=80',
  merc_rear:    'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=600&auto=format&fit=crop&q=80',
  exhaust:      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80',
  carbon:       'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80',
  intake:       'https://images.unsplash.com/photo-1540066019607-e5f69323a8dc?w=600&auto=format&fit=crop&q=80',
  wheel:        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&auto=format&fit=crop&q=80',
  steering:     'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&auto=format&fit=crop&q=80',
  steering2:    'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=600&auto=format&fit=crop&q=80',
  interior:     'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&auto=format&fit=crop&q=80'
};

/* ─── PRODUCT CATALOGUE ──────────────────────────────
   Categories: grille · carbon · exhaust · downpipe · intake · wheel · steering
   ──────────────────────────────────────────────────── */
var PRODUCTS = [

  /* ════ AUDI ════ */
  { id:'a1',  make:'audi', cat:'grille',   badge:'bestseller', name:'RS Honeycomb Front Grille',          sub:'Fits A4/S4 B9 · 2017–2024',        price:289.99,  img:IMG.audi_front  },
  { id:'a2',  make:'audi', cat:'grille',   badge:'instock',    name:'S-Line Gloss Black Grille',          sub:'Fits A3/S3 8V · 2013–2020',        price:229.99,  img:IMG.audi_front  },
  { id:'a3',  make:'audi', cat:'carbon',   badge:'bestseller', name:'Carbon Fibre Mirror Caps',           sub:'Fits A4/A5/S4/S5 B9 · 2017+',      price:149.99,  img:IMG.carbon      },
  { id:'a4',  make:'audi', cat:'carbon',   badge:'hot',        name:'Carbon Rear Diffuser',               sub:'Fits RS3 8Y · 2021+',               price:349.99,  img:IMG.audi_rear   },
  { id:'a5',  make:'audi', cat:'carbon',   badge:'instock',    name:'Carbon Trunk Spoiler',               sub:'Fits A5/S5 Coupe B9 · 2017+',       price:279.99,  img:IMG.audi_side   },
  { id:'a6',  make:'audi', cat:'exhaust',  badge:'bestseller', name:'Cat-Back Valved Exhaust',            sub:'Fits S4/S5 3.0T B9 · 2018+',        price:1749.99, img:IMG.exhaust     },
  { id:'a7',  make:'audi', cat:'exhaust',  badge:'instock',    name:'Titanium Quad-Tip Exhaust',          sub:'Fits RS3 2.5T 8Y · 2021+',          price:1299.99, img:IMG.exhaust     },
  { id:'a8',  make:'audi', cat:'downpipe', badge:'hot',        name:'High-Flow Catted Downpipe',          sub:'Fits S4/S5 3.0T B9 · 2018+',        price:499.99,  img:IMG.audi_rear   },
  { id:'a9',  make:'audi', cat:'downpipe', badge:'instock',    name:'Catless Downpipe',                   sub:'Fits RS3 2.5T 8Y · 2021+ (Race)',   price:379.99,  img:IMG.audi_rear   },
  { id:'a10', make:'audi', cat:'intake',   badge:'bestseller', name:'Cold Air Intake System',             sub:'Fits A4/S4 B9 2.0T/3.0T · 2017+',   price:399.99,  img:IMG.intake      },
  { id:'a11', make:'audi', cat:'intake',   badge:'instock',    name:'Performance Air Filter Upgrade',     sub:'Fits A3/S3/RS3 8V/8Y',              price:129.99,  img:IMG.intake      },
  { id:'a12', make:'audi', cat:'wheel',    badge:'instock',    name:'19" Flow-Forged Alloy Wheels',       sub:'Fits A4/S4/RS4 B9 · Set of 4',      price:1299.99, img:IMG.audi_front  },
  { id:'a13', make:'audi', cat:'steering', badge:'bestseller', name:'RS Carbon Flat-Bottom Steering Wheel', sub:'Fits A4/A5/S4/S5/RS4/RS5 B9 · 2017+', price:489.99, img:IMG.steering },
  { id:'a14', make:'audi', cat:'steering', badge:'hot',        name:'S-Line Alcantara Sport Wheel',       sub:'Fits A3/S3/RS3 8V/8Y · 2013+',      price:349.99,  img:IMG.steering2   },

  /* ════ BMW ════ */
  { id:'b1',  make:'bmw',  cat:'grille',   badge:'bestseller', name:'M3 Competition Kidney Grille',       sub:'Fits M3 G80 · M4 G82/G83 · 2021+', price:389.99,  img:IMG.bmw_front   },
  { id:'b2',  make:'bmw',  cat:'grille',   badge:'hot',        name:'M Performance Gloss Black Grille',   sub:'Fits 3 Series G20 · 2019–2024',     price:319.99,  img:IMG.bmw_front   },
  { id:'b3',  make:'bmw',  cat:'carbon',   badge:'bestseller', name:'Carbon Fibre Mirror Caps',           sub:'Fits M3 G80 / M4 G82 · 2021+',     price:169.99,  img:IMG.carbon      },
  { id:'b4',  make:'bmw',  cat:'carbon',   badge:'instock',    name:'Carbon Rear Boot Spoiler',           sub:'Fits 3 Series G20 / M3 G80',        price:449.99,  img:IMG.bmw_rear    },
  { id:'b5',  make:'bmw',  cat:'carbon',   badge:'hot',        name:'Carbon Front Splitter Lip',          sub:'Fits M3 G80 / M4 G82 · 2021+',     price:349.99,  img:IMG.bmw_front   },
  { id:'b6',  make:'bmw',  cat:'exhaust',  badge:'bestseller', name:'M3/M4 Valved Cat-Back Exhaust',      sub:'Fits M3 G80 · M4 G82 · S58 3.0T',  price:2199.99, img:IMG.exhaust     },
  { id:'b7',  make:'bmw',  cat:'exhaust',  badge:'instock',    name:'N55 Titanium Axle-Back Exhaust',     sub:'Fits 335i/435i F30/F32 · 2012–18',  price:899.99,  img:IMG.exhaust     },
  { id:'b8',  make:'bmw',  cat:'downpipe', badge:'bestseller', name:'S58 High-Flow Catted Downpipes',     sub:'Fits M3 G80 / M4 G82 · 2021+',     price:749.99,  img:IMG.bmw_rear    },
  { id:'b9',  make:'bmw',  cat:'downpipe', badge:'instock',    name:'N55 Catless Downpipe',               sub:'Fits 335i/435i F-Chassis (Race)',   price:449.99,  img:IMG.bmw_rear    },
  { id:'b10', make:'bmw',  cat:'intake',   badge:'hot',        name:'S58 Cold Air Intake System',         sub:'Fits M3 G80 / M4 G82 · 2021+',     price:699.99,  img:IMG.intake      },
  { id:'b11', make:'bmw',  cat:'intake',   badge:'instock',    name:'N55 Performance Intake',             sub:'Fits 335i/435i/M235i F-Chassis',    price:399.99,  img:IMG.intake      },
  { id:'b12', make:'bmw',  cat:'wheel',    badge:'instock',    name:'19" Forged Alloy Wheels — Set of 4', sub:'Fits M3 G80 / M4 G82',             price:1799.99, img:IMG.bmw_side    },
  { id:'b13', make:'bmw',  cat:'steering', badge:'bestseller', name:'M Sport Carbon Flat-Bottom Wheel',   sub:'Fits M3 G80 / M4 G82 · 2021+',     price:529.99,  img:IMG.steering    },
  { id:'b14', make:'bmw',  cat:'steering', badge:'hot',        name:'M Performance Alcantara Steering Wheel', sub:'Fits 3/4 Series G20/G22 · 2019+', price:399.99, img:IMG.steering2  },

  /* ════ MERCEDES ════ */
  { id:'m1',  make:'mercedes', cat:'grille',   badge:'bestseller', name:'AMG Panamericana Front Grille',   sub:'Fits C63 AMG W205 · 2015–2021',    price:469.99,  img:IMG.merc_front  },
  { id:'m2',  make:'mercedes', cat:'grille',   badge:'hot',        name:'E63 AMG Diamond Radiator Grille', sub:'Fits E-Class W213 · 2016–2023',    price:429.99,  img:IMG.merc_front  },
  { id:'m3',  make:'mercedes', cat:'carbon',   badge:'bestseller', name:'AMG Carbon Fibre Mirror Caps',    sub:'Fits C/E/S-Class W205/W213/W222',  price:189.99,  img:IMG.carbon      },
  { id:'m4',  make:'mercedes', cat:'carbon',   badge:'instock',    name:'AMG Carbon Rear Diffuser',        sub:'Fits C63 AMG W205 · 2015–2021',    price:549.99,  img:IMG.merc_rear   },
  { id:'m5',  make:'mercedes', cat:'carbon',   badge:'hot',        name:'AMG Carbon Trunk Spoiler',        sub:'Fits C-Class W206 · 2022+',        price:399.99,  img:IMG.merc_rear   },
  { id:'m6',  make:'mercedes', cat:'exhaust',  badge:'bestseller', name:'C63 AMG Valved Cat-Back Exhaust', sub:'Fits C63/C63S AMG W205 · M177 V8', price:2499.99, img:IMG.exhaust     },
  { id:'m7',  make:'mercedes', cat:'exhaust',  badge:'instock',    name:'A45 AMG Titanium Exhaust Tips',   sub:'Fits A45/A45S AMG W177 · 2019+',   price:299.99,  img:IMG.exhaust     },
  { id:'m8',  make:'mercedes', cat:'downpipe', badge:'hot',        name:'M177 High-Flow Catted Downpipes', sub:'Fits C63/E63 AMG · M177 V8',       price:899.99,  img:IMG.merc_rear   },
  { id:'m9',  make:'mercedes', cat:'downpipe', badge:'instock',    name:'M139 Catless Downpipe',           sub:'Fits A45S/CLA45S AMG · 2020+',     price:499.99,  img:IMG.merc_rear   },
  { id:'m10', make:'mercedes', cat:'intake',   badge:'bestseller', name:'AMG Cold Air Intake Kit',         sub:'Fits C63 AMG W205 · M177 4.0T',    price:649.99,  img:IMG.intake      },
  { id:'m11', make:'mercedes', cat:'intake',   badge:'instock',    name:'A45 AMG Performance Intake',      sub:'Fits A45S AMG W177 · M139 2.0T',   price:449.99,  img:IMG.intake      },
  { id:'m12', make:'mercedes', cat:'wheel',    badge:'instock',    name:'19" AMG Alloy Wheels — Set of 4', sub:'Fits C/E Class AMG · W205/W213',   price:1599.99, img:IMG.merc_side   },
  { id:'m13', make:'mercedes', cat:'steering', badge:'bestseller', name:'AMG Carbon Performance Steering Wheel', sub:'Fits C63/E63/G63 AMG · W205/W213', price:569.99, img:IMG.steering },
  { id:'m14', make:'mercedes', cat:'steering', badge:'hot',        name:'AMG Alcantara Flat-Bottom Wheel', sub:'Fits C-Class W206 / GLE · 2022+',  price:429.99,  img:IMG.steering2   }

];

/* ─── CART ──────────────────────────────────────────── */
var CART_KEY = 'velox_cart_v4';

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
  if (p) showToast('✓ ' + p.name + ' added to cart');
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

window.addToCart      = addToCart;
window.removeFromCart = removeFromCart;
window.changeQty      = changeQty;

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

/* ─── TOAST ─────────────────────────────────────────── */
var _toastTimer = null;
function showToast(msg) {
  var el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(function(){ el.classList.remove('show'); }, 3200);
}

/* ─── BADGE & CARD HTML ─────────────────────────────── */
function badgeHtml(badge) {
  if (!badge) return '';
  var labels  = { bestseller:'Best Seller', instock:'In Stock', hot:'🔥 High Demand' };
  var classes = { bestseller:'badge-bestseller', instock:'badge-instock', hot:'badge-hot' };
  return '<div class="pcard-badges"><span class="badge ' + (classes[badge]||'') + '">' + (labels[badge]||badge) + '</span></div>';
}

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
  var grid  = document.getElementById('product-grid');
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

/* ─── FILTER PILLS ───────────────────────────────────── */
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

/* ─── MOBILE NAV ─────────────────────────────────────── */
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

/* ─── CART BINDINGS ──────────────────────────────────── */
function initCart() {
  document.querySelectorAll('#cart-btn, #mobile-cart-btn').forEach(function(btn) {
    if (btn) btn.addEventListener('click', openCart);
  });
  var cb = document.getElementById('cart-close');
  if (cb) cb.addEventListener('click', closeCart);
  var ov = document.getElementById('cart-overlay');
  if (ov) ov.addEventListener('click', closeCart);
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') { closeCart(); closeChatWidget(); } });
  updateCartBadge();
}

/* ─── CONTACT FORM ───────────────────────────────────── */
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
    var btn = form.querySelector('[type="submit"]');
    if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }
    setTimeout(function() {
      if (note) { note.textContent = '✓ Message sent! We\'ll reply within 24 hours.'; note.style.color = '#2a9d60'; }
      if (btn)  { btn.textContent = '✓ Sent'; }
      form.reset();
    }, 900);
  });
}

/* ─── NEWSLETTER POPUP ───────────────────────────────────────────
   Shows after 6 seconds on first visit (dismissed state in localStorage).
   ─────────────────────────────────────────────────────────────── */
var NL_KEY = 'velox_nl_dismissed';

function initNewsletter() {
  var modal = document.getElementById('newsletter-modal');
  if (!modal) return;
  if (localStorage.getItem(NL_KEY)) return; /* already dismissed */

  var closeBtn = document.getElementById('nl-close');
  var form     = document.getElementById('nl-form');
  var success  = document.getElementById('nl-success');

  function openModal() {
    modal.classList.add('is-open');
    modal.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';
    var emailInput = modal.querySelector('input[type="email"]');
    if (emailInput) setTimeout(function(){ emailInput.focus(); }, 400);
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    localStorage.setItem(NL_KEY, '1');
  }

  /* Show after 6 seconds */
  setTimeout(openModal, 6000);

  /* Close button */
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  /* Click backdrop to close */
  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeModal();
  });

  /* Escape key */
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  /* Form submit */
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var emailInput = form.querySelector('input[type="email"]');
      if (!emailInput || !emailInput.value) return;
      /* Show success state */
      form.style.display = 'none';
      if (success) success.style.display = '';
      localStorage.setItem(NL_KEY, '1');
      setTimeout(closeModal, 3000);
    });
  }
}

/* ─── TORQ AI CHATBOT ────────────────────────────────────────────
   Seamless keyword-matching chatbot. Feels alive.
   ─────────────────────────────────────────────────────────────── */
var TORQ_RESPONSES = [
  {
    keys: ['hello','hi','hey','sup','yo','hiya'],
    reply: "Hey! 👋 I'm TORQ, your Velox Steer specialist. Looking for a specific part, or just browsing? I can help you find the right upgrade for your AMG, M-Series, or Audi."
  },
  {
    keys: ['steering wheel','steering','wheel upgrade','flat bottom','alcantara'],
    reply: "Our steering wheels are the showpiece 🏎️ We stock carbon flat-bottom and Alcantara sport wheels for BMW M3/M4, Mercedes AMG C63/E63/G63, and Audi RS/S-Line. Prices from $349. Want me to point you to your car's options?"
  },
  {
    keys: ['exhaust','cat-back','axle-back','sound','loud','titanium','tips'],
    reply: "Our exhausts turn heads before you even arrive 🔊 We carry valved cat-back systems and titanium axle-backs for S58, M177 V8, and S4/S5 3.0T engines. Top pick: the M3/M4 Valved system at $2,199 — full crackle, full control."
  },
  {
    keys: ['carbon','carbon fibre','carbon fiber','cf','mirror cap','diffuser','spoiler','splitter'],
    reply: "Carbon fibre is where the real transformation happens ✨ Mirror caps, rear diffusers, front splitters, trunk spoilers — all available for Audi, BMW, and Mercedes. Most pieces are direct bolt-on, no modification needed."
  },
  {
    keys: ['grille','kidney','panamericana','honeycomb','front grille','radiator grille'],
    reply: "Front grilles are our fastest sellers — instant visual upgrade 🖤 The BMW M3 Competition Kidney Grille, Mercedes AMG Panamericana, and Audi RS Honeycomb are all in stock. Which car are you fitting?"
  },
  {
    keys: ['intake','cold air','air filter','performance intake','cai'],
    reply: "A quality cold air intake gives you both the power and the induction sound 💨 We carry systems for the S58, M177, S4/S5 3.0T, and more. The S58 Cold Air Intake at $699 is a crowd favourite."
  },
  {
    keys: ['downpipe','dp','catless','catted','decat','high flow'],
    reply: "Downpipes are the hidden weapon — serious gains with the right tune 🔧 We have catted (street legal) and catless (track) options. What engine are you running?"
  },
  {
    keys: ['wheel','wheels','rims','forged','alloy','set of 4'],
    reply: "Our forged and flow-forged alloys are light, strong, and look incredible. Available in 19\" for M3/M4, AMG models, and Audi S/RS. Sets starting from $1,299. Need a specific fitment?"
  },
  {
    keys: ['audi','a4','a5','s4','s5','rs3','rs4','rs5','tt'],
    reply: "Audi fans, you're in good hands 🤙 We stock grilles, carbon parts, exhausts, downpipes, intakes, steering wheels and wheels across the A4/S4/RS4 B9, A3/S3/RS3 8V/8Y, and A5/S5 ranges. What are you building?"
  },
  {
    keys: ['bmw','m3','m4','m5','335','435','m2','g80','g82','f80','f82'],
    reply: "BMW M-cars deserve the full treatment 💙 We're stocked across M3 G80, M4 G82, 335i/435i F-chassis, and more. Grilles, carbon, exhausts, downpipes, steering wheels — what's the project?"
  },
  {
    keys: ['mercedes','amg','c63','e63','g63','a45','cla45','gle','gls'],
    reply: "AMG builds deserve AMG-level upgrades ⭐ From the brutal C63 V8 to the rocket A45S — we've got exhaust, downpipe, grille, carbon, steering wheel and intake options for the full AMG lineup."
  },
  {
    keys: ['price','prices','how much','cost','cheap','expensive','budget'],
    reply: "Our parts range from $129 (performance air filters) up to $2,499 (C63 AMG valved cat-back). Steering wheels start at $349. Everything ships direct to your door — want a range for a specific category?"
  },
  {
    keys: ['ship','shipping','delivery','how long','arrive','customs','duty'],
    reply: "We ship all orders direct to your door, customs cleared 📦 Standard delivery is 14–21 days. We confirm fitment before every order ships. Got a specific timeline? Let me know and I'll check for you."
  },
  {
    keys: ['fit','fitment','will it fit','compatible','fits my','fitcheck'],
    reply: "Fitment is our obsession — every single part is verified before it ships ✅ Tell me your car (make, model, year) and I'll confirm the exact fit for you."
  },
  {
    keys: ['return','refund','warranty','guarantee','broken','damaged','wrong'],
    reply: "We stand behind every part 💯 If something arrives damaged or incorrect, contact us within 7 days and we'll sort it immediately. Fitment issues are always on us."
  },
  {
    keys: ['install','installation','diy','mechanic','how to fit','fitting'],
    reply: "Most of our parts are direct bolt-on — no cutting, no modification 🔧 Mirror caps, grilles, and steering wheels are typically under an hour. Exhausts and downpipes will want a lift. Need more detail on a specific part?"
  },
  {
    keys: ['contact','email','phone','talk','speak','human','agent','real person'],
    reply: "For direct help, head to our <a href='contact.html' style='color:var(--gold);'>Contact page</a> — we reply within 24 hours. You can also add parts to your cart and submit an order inquiry with all your details in one go."
  },
  {
    keys: ['discount','coupon','deal','sale','offer','code','promo'],
    reply: "Sign up for our newsletter and you'll get 10% off your first order 🎁 Click the offer banner or use the popup when it appears. Worth it on a $500+ steering wheel!"
  },
  {
    keys: ['quality','real','oem','genuine','fake','replica','good'],
    reply: "All our parts are direct from verified, audited manufacturers — the same factories that supply European aftermarket brands 🏭 We inspect every supplier and verify fitment before listing. No compromises."
  },
  {
    keys: ['best','recommend','popular','top','favourite','favorite'],
    reply: "Our best sellers right now: 🥇 AMG Panamericana Grille ($469) · 🥈 M3/M4 Valved Exhaust ($2,199) · 🥉 Carbon Mirror Caps for BMW/Merc · 🏆 AMG Carbon Steering Wheel ($569). What's your car?"
  },
  {
    keys: ['thank','thanks','cheers','appreciate','helpful'],
    reply: "Anytime! 🙌 If you have more questions or need a fitment check, I'm right here. Go check the shop — there's something for every build."
  },
  {
    keys: ['bye','goodbye','later','cya','see you'],
    reply: "Catch you later! 🏎️💨 Your next upgrade is waiting in the shop."
  }
];

var TORQ_FALLBACKS = [
  "Good question! I'm not sure I caught that. Are you looking for a specific part — or can you tell me your car make and model? I'll find the right option for you.",
  "Hmm, let me get this right. What car are you upgrading? Once I know that, I can zero in on exactly what we have for you.",
  "I want to help! Try asking about a specific part (steering wheel, exhaust, grille...) or your car (BMW M3, AMG C63, Audi S4...) and I'll get you sorted.",
  "Not quite sure what you mean — but I love the energy! Tell me more about your build and I'll point you in the right direction 🔧"
];

var _torqHistory = [];
var _torqTypingTimer = null;

function torqMatch(input) {
  var lower = input.toLowerCase();
  var tokens = lower.split(/\W+/);
  var best = null;
  var bestScore = 0;
  TORQ_RESPONSES.forEach(function(r) {
    var score = 0;
    r.keys.forEach(function(k) {
      if (lower.indexOf(k) !== -1) score += 2;
      else tokens.forEach(function(t){ if (t === k || k.indexOf(t) !== -1) score += 1; });
    });
    if (score > bestScore) { bestScore = score; best = r; }
  });
  if (bestScore >= 1) return best.reply;
  return TORQ_FALLBACKS[Math.floor(Math.random() * TORQ_FALLBACKS.length)];
}

function torqAddMsg(text, role) {
  var msgs = document.getElementById('torq-messages');
  if (!msgs) return;
  var wrap = document.createElement('div');
  wrap.className = 'chat-msg ' + role;
  var bubble = document.createElement('div');
  bubble.className = 'chat-bubble';
  bubble.innerHTML = text;
  wrap.appendChild(bubble);
  msgs.appendChild(wrap);
  msgs.scrollTop = msgs.scrollHeight;
}

function torqShowTyping() {
  var msgs = document.getElementById('torq-messages');
  if (!msgs) return;
  var wrap = document.createElement('div');
  wrap.className = 'chat-msg bot';
  wrap.id = 'torq-typing';
  wrap.innerHTML = '<div class="chat-bubble chat-typing"><span class="chat-typing-dot"></span><span class="chat-typing-dot"></span><span class="chat-typing-dot"></span></div>';
  msgs.appendChild(wrap);
  msgs.scrollTop = msgs.scrollHeight;
}

function torqRemoveTyping() {
  var el = document.getElementById('torq-typing');
  if (el) el.remove();
}

function torqSend(text) {
  text = text.trim();
  if (!text) return;

  torqAddMsg(text, 'user');
  _torqHistory.push({ role:'user', text:text });

  var input = document.getElementById('torq-input');
  if (input) input.value = '';

  torqShowTyping();

  var delay = 700 + Math.random() * 600;
  clearTimeout(_torqTypingTimer);
  _torqTypingTimer = setTimeout(function() {
    torqRemoveTyping();
    var reply = torqMatch(text);
    torqAddMsg(reply, 'bot');
    _torqHistory.push({ role:'bot', text:reply });
  }, delay);
}

window.torqSend = torqSend;

function openChatWidget() {
  var widget = document.getElementById('chat-widget');
  if (!widget) return;
  widget.classList.add('is-open');
  var pulse = widget.querySelector('.chat-pulse');
  if (pulse) pulse.style.display = 'none';
  var input = document.getElementById('torq-input');
  if (input) setTimeout(function(){ input.focus(); }, 300);
}

function closeChatWidget() {
  var widget = document.getElementById('chat-widget');
  if (widget) widget.classList.remove('is-open');
}

function initChatWidget() {
  var widget  = document.getElementById('chat-widget');
  var toggle  = document.getElementById('chat-toggle');
  var closeBtn = document.getElementById('chat-close');
  var sendBtn  = document.getElementById('torq-send');
  var input    = document.getElementById('torq-input');
  var chips    = document.querySelectorAll('.chat-chip');
  if (!widget || !toggle) return;

  toggle.addEventListener('click', function() {
    if (widget.classList.contains('is-open')) { closeChatWidget(); }
    else { openChatWidget(); }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeChatWidget);

  if (sendBtn) sendBtn.addEventListener('click', function() {
    if (input) torqSend(input.value);
  });

  if (input) {
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); torqSend(input.value); }
    });
  }

  chips.forEach(function(chip) {
    chip.addEventListener('click', function() {
      torqSend(chip.textContent);
    });
  });
}

/* ─── SCROLL REVEAL ──────────────────────────────────── */
function initScrollReveal() {
  var revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(function(el){ el.classList.add('revealed'); });
    return;
  }

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(function(el){ observer.observe(el); });
}

/* ─── ANIMATED COUNTERS ──────────────────────────────── */
function animateCounter(el, target, suffix, duration) {
  var start = 0;
  var step = target / (duration / 16);
  var timer = setInterval(function() {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.round(start).toLocaleString() + suffix;
  }, 16);
}

function initCounters() {
  var counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  if (!('IntersectionObserver' in window)) {
    counters.forEach(function(el){
      el.textContent = el.dataset.target + (el.dataset.suffix || '');
    });
    return;
  }

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var target = parseFloat(el.dataset.target);
        var suffix = el.dataset.suffix || '';
        animateCounter(el, target, suffix, 1200);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function(el){ observer.observe(el); });
}

/* ─── HEADER SCROLL EFFECT ───────────────────────────── */
function initHeaderScroll() {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var lastY = 0;
  window.addEventListener('scroll', function() {
    var y = window.scrollY;
    if (y > 80) { header.classList.add('scrolled'); }
    else         { header.classList.remove('scrolled'); }
    lastY = y;
  }, { passive: true });
}

/* ─── HERO PARALLAX (subtle) ─────────────────────────── */
function initParallax() {
  var hero = document.querySelector('.hero');
  if (!hero) return;
  window.addEventListener('scroll', function() {
    var y = window.scrollY;
    if (y < 600) {
      hero.style.backgroundPositionY = Math.round(y * 0.35) + 'px';
    }
  }, { passive: true });
}

/* ─── INIT ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {
  initCart();
  initMobileNav();
  initFilters();
  renderFeatured();
  initContactForm();
  initNewsletter();
  initChatWidget();
  initScrollReveal();
  initCounters();
  initHeaderScroll();
  initParallax();
});
