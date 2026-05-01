/* ═══════════════════════════════════════════════
   EURO PERFORMANCE HAUS — script.js v6
   Per-SKU hero (Unsplash) + unique alternates (Pexels)
   Homepage rails: Audi | BMW | Mercedes (never mixed)
   Lightbox · Cart · Filters · Car Assistant (voice + optional proxy AI)
   Build 2026-04-26: All catalog heroes use images/*.png (no Unsplash/Pexels watermarks). TORQ chat = thread + fixed composer.
   ═══════════════════════════════════════════════ */

'use strict';
window.VELOX_STEER_BUILD = '2026-04-27-no-studio-hero-clicks';

/* Legacy helpers: Unsplash id → URL, Pexels id → URL (optional alternates in data). Catalog SKUs use images/*.png. */
function P(id) {
  return 'https://images.unsplash.com/photo-' + id + '?w=880&auto=format&fit=crop&q=82';
}

function R(pexelsId) {
  return 'https://images.pexels.com/photos/' + pexelsId + '/pexels-photo-' + pexelsId + '.jpeg?auto=compress&cs=tinysrgb&w=880&fit=crop';
}

/** Primary + alternates for card + lightbox (`extra` = full URL, `images/…` path, or Unsplash id for P()). */
function productPhotoUrls(p) {
  var out = [p.img];
  (p.extra || []).forEach(function (x) {
    if (typeof x !== 'string' || !x) return;
    if (x.indexOf('http') === 0) out.push(x);
    else if (x.indexOf('images/') === 0 || /\.(png|jpe?g|webp|gif|svg)(\?|#|$)/i.test(x)) out.push(x);
    else out.push(P(x));
  });
  return out;
}

var PRODUCTS = [

  { id:'a1', make:'audi', cat:'grille',   badge:'bestseller', name:'RS Honeycomb Front Grille',         sub:'Fits A4/S4 B9 · 2017–2024',       price:289.99, img:'images/audi-rs-honeycomb-grille-product.png', extra:['images/audi-s4-honeycomb-grille-vehicle.png'] },
  { id:'a2', make:'audi', cat:'grille',   badge:'instock',    name:'S-Line Gloss Black Grille',         sub:'Fits A3/S3 8V · 2013–2020',       price:229.99, img:'images/audi-sline-gloss-black-grille-product.png', extra:['images/audi-sline-gloss-black-grille-vehicle.png'] },
  { id:'a3', make:'audi', cat:'carbon',   badge:'bestseller', name:'Carbon Fibre Mirror Caps',          sub:'Fits A4/A5/S4/S5 B9 · 2017+',     price:149.99, img:'images/audi-carbon-mirror-caps-primary.png', extra:['images/audi-carbon-mirror-caps-secondary.png'] },
  { id:'a4', make:'audi', cat:'carbon',   badge:'hot',        name:'Carbon Rear Diffuser',              sub:'Fits RS3 8Y · 2021+',              price:349.99, img:'images/audi-carbon-rear-diffuser-primary.png', extra:['images/audi-carbon-rear-diffuser-secondary.png'] },
  { id:'a5', make:'audi', cat:'carbon',   badge:'instock',    name:'Carbon Trunk Spoiler',              sub:'Fits A5/S5 Coupe B9 · 2017+',     price:279.99, img:'images/audi-carbon-trunk-spoiler-primary.png', extra:['images/audi-carbon-trunk-spoiler-secondary.png'] },
  { id:'a6', make:'audi', cat:'exhaust',  badge:'bestseller', name:'Cat-Back Valved Exhaust',           sub:'Fits S4/S5 3.0T B9 · 2018+',      price:1749.99,img:'images/audi-catback-valved-exhaust-primary.png', extra:['images/audi-catback-valved-exhaust-secondary.png'] },
  { id:'a7', make:'audi', cat:'exhaust',  badge:'instock',    name:'Titanium Quad-Tip Exhaust',         sub:'Fits RS3 2.5T 8Y · 2021+',        price:1299.99,img:'images/audi-titanium-quad-tip-exhaust-primary.png', extra:['images/audi-titanium-quad-tip-exhaust-secondary.png'] },
  { id:'a8', make:'audi', cat:'downpipe', badge:'hot',        name:'High-Flow Catted Downpipe',         sub:'Fits S4/S5 3.0T B9 · 2018+',      price:499.99, img:'images/audi-high-flow-catted-downpipe-primary.png', extra:['images/audi-high-flow-catted-downpipe-secondary.png'] },
  { id:'a9', make:'audi', cat:'downpipe', badge:'instock',    name:'Catless Downpipe',                  sub:'Fits RS3 2.5T 8Y · 2021+ (Race)', price:379.99, img:'images/audi-catless-downpipe-primary.png', extra:['images/audi-catless-downpipe-secondary.png'] },
  { id:'a10',make:'audi', cat:'intake',   badge:'bestseller', name:'Cold Air Intake System',            sub:'Fits A4/S4 B9 2.0T/3.0T · 2017+', price:399.99, img:'images/audi-cold-air-intake-primary.png', extra:['images/audi-cold-air-intake-secondary.png'] },
  { id:'a11',make:'audi', cat:'intake',   badge:'instock',    name:'Performance Air Filter Upgrade',    sub:'Fits A3/S3/RS3 8V/8Y',            price:129.99, img:'images/audi-performance-air-filter-primary.png', extra:['images/audi-performance-air-filter-secondary.png'] },
  { id:'a12',make:'audi', cat:'wheel',    badge:'instock',    name:'19" Flow-Forged Alloy Wheels',      sub:'Fits A4/S4/RS4 B9 · Set of 4',    price:1299.99,img:'images/audi-alloy-wheels-primary.png', extra:['images/audi-alloy-wheels-secondary.png'] },
  { id:'a13',make:'audi', cat:'steering', badge:'bestseller', name:'Alcantara RS Sport Steering Wheel', sub:'B9 A4, S4, RS4, A5, Q5 (confirm with VIN)', price:1099.99, img:'images/audi-alcantara-rs-steering-primary.png', extra:['images/audi-alcantara-rs-steering-secondary.png'] },

  { id:'b1', make:'bmw',  cat:'grille',   badge:'bestseller', name:'M3 Competition Kidney Grille',      sub:'Fits M3 G80 · M4 G82/G83 · 2021+',price:389.99, img:'images/bmw-m3-competition-kidney-grille-primary.png', extra:['images/bmw-m3-competition-kidney-grille-secondary.png'] },
  { id:'b2', make:'bmw',  cat:'grille',   badge:'hot',        name:'M Performance Gloss Black Grille',  sub:'Fits 3 Series G20 · 2019–2024',   price:319.99, img:'images/bmw-m-performance-gloss-black-grille-primary.png', extra:['images/bmw-m-performance-gloss-black-grille-secondary.png'] },
  { id:'b3', make:'bmw',  cat:'carbon',   badge:'bestseller', name:'Carbon Fibre Mirror Caps',          sub:'Fits M3 G80 / M4 G82 · 2021+',   price:169.99, img:'images/bmw-carbon-mirror-caps-primary.png', extra:['images/bmw-carbon-mirror-caps-secondary.png'] },
  { id:'b4', make:'bmw',  cat:'carbon',   badge:'instock',    name:'Carbon Trunk Spoiler',              sub:'Fits 3 Series G20 / M3 G80',      price:449.99, img:'images/bmw-carbon-rear-boot-spoiler-primary.png', extra:['images/bmw-carbon-rear-boot-spoiler-secondary.png'] },
  { id:'b5', make:'bmw',  cat:'carbon',   badge:'hot',        name:'Carbon Front Splitter Lip',         sub:'Fits M3 G80 / M4 G82 · 2021+',   price:349.99, img:'images/bmw-carbon-front-splitter-primary.png', extra:['images/bmw-carbon-front-splitter-secondary.png'] },
  { id:'b6', make:'bmw',  cat:'exhaust',  badge:'bestseller', name:'M3/M4 Valved Cat-Back Exhaust',     sub:'Fits M3 G80 · M4 G82 · S58 3.0T', price:2199.99,img:'images/bmw-m3-m4-valved-catback-exhaust-primary.png', extra:['images/bmw-m3-m4-valved-catback-exhaust-secondary.png'] },
  { id:'b7', make:'bmw',  cat:'exhaust',  badge:'instock',    name:'N55 Titanium Axle-Back Exhaust',    sub:'Fits 335i/435i F30/F32 · 2012–18', price:899.99, img:'images/bmw-n55-titanium-axle-back-exhaust-primary.png', extra:['images/bmw-n55-titanium-axle-back-exhaust-secondary.png'] },
  { id:'b8', make:'bmw',  cat:'downpipe', badge:'bestseller', name:'S58 High-Flow Catted Downpipes',    sub:'Fits M3 G80 / M4 G82 · 2021+',   price:749.99, img:'images/bmw-s58-high-flow-catted-downpipes-primary.png', extra:['images/bmw-s58-high-flow-catted-downpipes-secondary.png'] },
  { id:'b9', make:'bmw',  cat:'downpipe', badge:'instock',    name:'N55 Catless Downpipe',              sub:'Fits 335i/435i F-Chassis (Race)', price:449.99, img:'images/bmw-n55-catless-downpipe-primary.png', extra:['images/bmw-n55-catless-downpipe-secondary.png'] },
  { id:'b10',make:'bmw',  cat:'intake',   badge:'hot',        name:'S58 Cold Air Intake System',        sub:'Fits M3 G80 / M4 G82 · 2021+',   price:699.99, img:'images/bmw-s58-cold-air-intake-primary.png', extra:['images/bmw-s58-cold-air-intake-secondary.png'] },
  { id:'b11',make:'bmw',  cat:'intake',   badge:'instock',    name:'N55 Performance Intake',            sub:'Fits 335i/435i/M235i F-Chassis',  price:399.99, img:'images/bmw-n55-performance-intake-primary.png', extra:['images/bmw-n55-performance-intake-secondary.png'] },
  { id:'b12',make:'bmw',  cat:'wheel',    badge:'instock',    name:'19" Forged Alloy Wheels — Set of 4',sub:'Fits M3 G80 / M4 G82',           price:1799.99,img:'images/bmw-19-forged-alloy-wheels-primary.png', extra:['images/bmw-19-forged-alloy-wheels-secondary.png'] },
  { id:'b13',make:'bmw',  cat:'steering', badge:'bestseller', name:'Alcantara M Performance Steering Wheel', sub:'G20, G22, G80, G82 (VIN at order)', price:1199.99, img:'images/bmw-alcantara-m-performance-steering-primary.png', extra:['images/bmw-alcantara-m-performance-steering-secondary.png'] },

  { id:'m1', make:'mercedes', cat:'grille',   badge:'bestseller', name:'AMG Panamericana Front Grille',   sub:'Fits C63 AMG W205 · 2015–2021',   price:469.99, img:'images/mercedes-amg-panamericana-grille-primary.png', extra:['images/mercedes-amg-panamericana-grille-secondary.png'] },
  { id:'m2', make:'mercedes', cat:'grille',   badge:'hot',        name:'E63 AMG Diamond Radiator Grille', sub:'Fits E-Class W213 · 2016–2023',   price:429.99, img:'images/mercedes-e63-diamond-radiator-grille-primary.png', extra:['images/mercedes-e63-diamond-radiator-grille-secondary.png'] },
  { id:'m3', make:'mercedes', cat:'carbon',   badge:'bestseller', name:'AMG Carbon Fibre Mirror Caps',    sub:'Fits C/E/S-Class W205/W213/W222', price:189.99, img:'images/mercedes-amg-carbon-mirror-caps-primary.png', extra:['images/mercedes-amg-carbon-mirror-caps-secondary.png'] },
  { id:'m4', make:'mercedes', cat:'carbon',   badge:'instock',    name:'AMG Carbon Rear Diffuser',        sub:'Fits C63 AMG W205 · 2015–2021',   price:549.99, img:'images/mercedes-amg-carbon-rear-diffuser-primary.png', extra:['images/mercedes-amg-carbon-rear-diffuser-secondary.png'] },
  { id:'m5', make:'mercedes', cat:'carbon',   badge:'hot',        name:'AMG Carbon Trunk Spoiler',        sub:'Fits C-Class W206 · 2022+',       price:399.99, img:'images/mercedes-amg-carbon-trunk-spoiler-primary.png', extra:['images/mercedes-amg-carbon-trunk-spoiler-secondary.png'] },
  { id:'m6', make:'mercedes', cat:'exhaust',  badge:'bestseller', name:'C63 AMG Valved Cat-Back Exhaust', sub:'Fits C63/C63S AMG W205 · M177 V8',price:2499.99,img:'images/mercedes-c63-amg-valved-catback-exhaust-primary.png', extra:['images/mercedes-c63-amg-valved-catback-exhaust-secondary.png'] },
  { id:'m7', make:'mercedes', cat:'exhaust',  badge:'instock',    name:'A45 AMG Titanium Exhaust Tips',   sub:'Fits A45/A45S AMG W177 · 2019+',  price:299.99, img:'images/mercedes-a45-amg-titanium-exhaust-tips-primary.png', extra:['images/mercedes-a45-amg-titanium-exhaust-tips-secondary.png'] },
  { id:'m8', make:'mercedes', cat:'downpipe', badge:'hot',        name:'M177 High-Flow Catted Downpipes', sub:'Fits C63/E63 AMG · M177 V8',      price:899.99, img:'images/mercedes-m177-high-flow-catted-downpipes-primary.png', extra:['images/mercedes-m177-high-flow-catted-downpipes-secondary.png'] },
  { id:'m9', make:'mercedes', cat:'downpipe', badge:'instock',    name:'M139 Catless Downpipe',           sub:'Fits A45S/CLA45S AMG · 2020+',    price:499.99, img:'images/mercedes-m139-catless-downpipe-primary.png', extra:['images/mercedes-m139-catless-downpipe-secondary.png'] },
  { id:'m10',make:'mercedes', cat:'intake',   badge:'bestseller', name:'AMG Cold Air Intake Kit',         sub:'Fits C63 AMG W205 · M177 4.0T',   price:649.99, img:'images/mercedes-amg-cold-air-intake-kit-primary.png', extra:['images/mercedes-amg-cold-air-intake-kit-secondary.png'] },
  { id:'m11',make:'mercedes', cat:'intake',   badge:'instock',    name:'A45 AMG Performance Intake',      sub:'Fits A45S AMG W177 · M139 2.0T',  price:449.99, img:'images/mercedes-a45-amg-performance-intake-primary.png', extra:['images/mercedes-a45-amg-performance-intake-secondary.png'] },
  { id:'m12',make:'mercedes', cat:'wheel',    badge:'instock',    name:'19" AMG Alloy Wheels — Set of 4', sub:'Fits C/E Class AMG · W205/W213',  price:1599.99,img:'images/mercedes-19-amg-alloy-wheels-primary.png', extra:['images/mercedes-19-amg-alloy-wheels-secondary.png'] },
  { id:'m13',make:'mercedes', cat:'steering', badge:'bestseller', name:'Alcantara AMG Performance Steering Wheel', sub:'W205, W213, C253, X253 (VIN at order)', price:1149.99, img:'images/mercedes-alcantara-amg-performance-steering-primary.png', extra:['images/mercedes-alcantara-amg-performance-steering-secondary.png'] },

  /* Valved / sport exhausts: each `img` is a unique Unsplash still (tips, rear, or hardware), matched by marque. */
  { id:'x1',  make:'bmw',      cat:'exhaust', badge:'bestseller', name:'2019–2023 X5/X6 M50i Valved Sport Exhaust',     sub:'G05/G06, M50i, valved',                          price:2499.99, fromPrice:true, reviews:0,  rating:5, img:'images/bmw-x5-x6-m50i-valved-sport-exhaust-primary.png', extra:['images/bmw-x5-x6-m50i-valved-sport-exhaust-secondary.png'] },
  { id:'x2',  make:'bmw',      cat:'exhaust', badge: undefined,  name:'2019+ M8 Valved Sport Exhaust',                sub:'F91, F92, F93',                                price:1749.99, fromPrice:true, reviews:0,  rating:5, img:'images/bmw-m8-valved-sport-exhaust-primary.png', extra:['images/bmw-m8-valved-sport-exhaust-secondary.png'] },
  { id:'x3',  make:'mercedes', cat:'exhaust', badge:'bestseller', name:'2024+ CLE450 / CLE53 AMG Valved Exhaust',  sub:'C236, A236',                                    price:2499.99, fromPrice:true, reviews:3,  rating:5, img:'images/mercedes-cle450-cle53-amg-valved-exhaust-primary.png', extra:['images/mercedes-cle450-cle53-amg-valved-exhaust-secondary.png'] },
  { id:'x4',  make:'bmw',      cat:'exhaust', badge:'bestseller', name:'2021+ M3 / M4 Valved Sport Exhaust',        sub:'G80, G82, G83, S58',                         price:1749.99, fromPrice:true, reviews:3,  rating:5, img:'images/bmw-m3-m4-valved-sport-exhaust-primary.png', extra:['images/bmw-m3-m4-valved-sport-exhaust-secondary.png'] },
  { id:'x5',  make:'bmw',      cat:'exhaust', badge: undefined,  name:'2019+ X5M / X6M Valved Sport Exhaust',        sub:'F95, F96',                                      price:2499.99, fromPrice:true, reviews:1,  rating:5, img:'images/bmw-x5m-x6m-valved-sport-exhaust-primary.png', extra:['images/bmw-x5m-x6m-valved-sport-exhaust-secondary.png'] },
  { id:'x6',  make:'bmw',      cat:'exhaust', badge:'bestseller', name:'2021+ 2 Series Valved Sport Exhaust',         sub:'G42',                                             price:1749.99, fromPrice:true, reviews:1,  rating:5, img:'images/bmw-2-series-g42-valved-sport-exhaust-primary.png', extra:['images/bmw-2-series-g42-valved-sport-exhaust-secondary.png'] },
  { id:'x7',  make:'audi',     cat:'exhaust', badge: undefined,  name:'2017–2023 R8 V10 Valved Sport Exhaust',      sub:'Gen 2, MK2',                                   price:2499.99, fromPrice:true, reviews:1,  rating:5, img:'images/audi-r8-v10-valved-sport-exhaust-primary.png', extra:['images/audi-r8-v10-valved-sport-exhaust-secondary.png'] },
  { id:'x8',  make:'bmw',      cat:'exhaust', badge: undefined,  name:'2018–2023 M5 Valved Sport Exhaust',            sub:'F90',                                             price:1749.99, fromPrice:true, reviews:1,  rating:5, img:'images/bmw-m5-f90-valved-sport-exhaust-primary.png', extra:['images/bmw-m5-f90-valved-sport-exhaust-secondary.png'] },
  { id:'x9',  make:'audi',     cat:'exhaust', badge: undefined,  name:'2019+ SQ7 / SQ8 / RSQ8 Resonator Delete Pipes', sub:'4M, 4M.5',                                      price:999.99,  fromPrice:true, reviews:0,  rating:5, img:'images/audi-sq7-sq8-rsq8-resonator-delete-primary.png', extra:['images/audi-sq7-sq8-rsq8-resonator-delete-secondary.png'] },
  { id:'x10', make:'bmw',      cat:'exhaust', badge: undefined,  name:'2019+ 330i / 430i Valved Sport Exhaust',       sub:'G20, G22, G23, G26',                        price:1749.99, fromPrice:true, reviews:0,  rating:5, img:'images/bmw-330i-430i-valved-sport-exhaust-primary.png', extra:['images/bmw-330i-430i-valved-sport-exhaust-secondary.png'] },
  { id:'x11', make:'audi',     cat:'exhaust', badge: undefined,  name:'2019+ RS6 / RS7 Valved Sport Exhaust',        sub:'C8',                                              price:2499.99, fromPrice:true, reviews:1,  rating:5, img:'images/audi-rs6-rs7-valved-sport-exhaust-primary.png', extra:['images/audi-rs6-rs7-valved-sport-exhaust-secondary.png'] },
  { id:'x12', make:'bmw',      cat:'exhaust', badge:'bestseller', name:'2016–2022 750i Valved Sport Exhaust',         sub:'G11, G12',                                    price:2499.99, fromPrice:true, reviews:2,  rating:5, img:'images/bmw-750i-g11-g12-valved-sport-exhaust-primary.png', extra:['images/bmw-750i-g11-g12-valved-sport-exhaust-secondary.png'] },
  { id:'x13', make:'bmw',      cat:'exhaust', badge: undefined,  name:'2015–2018 X5M / X6M Valved Sport Exhaust',     sub:'F85, F86',                                    price:2499.99, fromPrice:true, reviews:2,  rating:5, img:'images/bmw-f85-f86-x5m-x6m-valved-sport-exhaust-primary.png', extra:['images/bmw-f85-f86-x5m-x6m-valved-sport-exhaust-secondary.png'] },
  { id:'x14', make:'bmw',      cat:'exhaust', badge:'bestseller', name:'2025+ M5 Valved Sport Exhaust',                sub:'G90, G99',                                    price:2499.99, fromPrice:true, reviews:1,  rating:5, img:'images/bmw-m5-g90-g99-valved-sport-exhaust-primary.png', extra:['images/bmw-m5-g90-g99-valved-sport-exhaust-secondary.png'] },
  { id:'x15', make:'bmw',      cat:'exhaust', badge: undefined,  name:'2019+ X5 / X6 Valved Sport Exhaust (non-M)',  sub:'G05, G06',                                     price:2499.99, fromPrice:true, reviews:1,  rating:5, img:'images/bmw-g05-g06-x5-x6-valved-sport-exhaust-primary.png', extra:['images/bmw-g05-g06-x5-x6-valved-sport-exhaust-secondary.png'] },
  { id:'x16', make:'bmw',      cat:'exhaust', badge: undefined,  name:'2019+ M340i / M440i Valved Sport Exhaust',    sub:'G20, G22, G23, G26',                        price:2499.99, fromPrice:true, reviews:1,  rating:5, img:'images/bmw-m340i-m440i-valved-sport-exhaust-primary.png', extra:['images/bmw-m340i-m440i-valved-sport-exhaust-secondary.png'] },
  { id:'x17', make:'mercedes', cat:'exhaust', badge: undefined,  name:'2016–2022 E400 / E450 / E43 AMG Exhaust',    sub:'W213',                                            price:2499.99, fromPrice:true, reviews:0,  rating:5, img:'images/mercedes-e400-e450-e43-amg-exhaust-primary.png', extra:['images/mercedes-e400-e450-e43-amg-exhaust-secondary.png'] },
  { id:'x18', make:'audi',     cat:'exhaust', badge: undefined,  name:'2019+ RSQ8 Valved Sport Exhaust',             sub:'4M, 4K8',                                      price:2499.99, fromPrice:true, reviews:0,  rating:5, img:'images/audi-rsq8-valved-sport-exhaust-primary.png', extra:['images/audi-rsq8-valved-sport-exhaust-secondary.png'] },
  { id:'x19', make:'mercedes', cat:'exhaust', badge: undefined,  name:'2015–2023 C43 AMG Valved Sport Exhaust',     sub:'W205',                                            price:2499.99, fromPrice:true, reviews:1,  rating:5, img:'images/mercedes-c43-amg-valved-sport-exhaust-primary.png', extra:['images/mercedes-c43-amg-valved-sport-exhaust-secondary.png'] },
  { id:'x20', make:'bmw',      cat:'exhaust', badge: undefined,  name:'2019+ 220i / 228i Valved Sport Exhaust',       sub:'F44',                                             price:1749.99, fromPrice:true, reviews:2,  rating:4.5, img:'images/bmw-220i-228i-f44-valved-sport-exhaust-primary.png', extra:['images/bmw-220i-228i-f44-valved-sport-exhaust-secondary.png'] }

];

/* ─── CART ────────────────────────────────────── */
var CART_KEY = 'velox_cart_v3';
var CHECKOUT_BTN_SELECTOR = '.cart-checkout-btn';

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
  openCart();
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
  var next = cart[idx].qty + delta;
  if (next < 1) {
    removeFromCart(id);
    return;
  }
  cart[idx].qty = next;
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
    body.innerHTML = '<div class="cart-empty"><div class="cart-empty-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 01-8 0"/></svg></div><p>Your cart is empty.</p><a class="btn sm" href="shop.html">Browse Parts</a></div>';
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
  var wasOpen = d && d.classList.contains('is-open');
  if (d) d.classList.remove('is-open');
  if (o) o.classList.remove('is-visible');
  document.body.classList.remove('cart-open');
  if (wasOpen) {
    var btn = document.getElementById('cart-btn');
    if (btn && typeof btn.focus === 'function') btn.focus();
  }
}

function getStripeCheckoutEndpoint() {
  var w = window.EPH_STRIPE_CHECKOUT_URL || window.VELOX_STRIPE_CHECKOUT_URL;
  if (typeof w === 'string' && w.trim()) return w.trim();
  var m1 = document.querySelector('meta[name="eph-stripe-checkout"]');
  if (m1 && m1.content && m1.content.trim()) return m1.content.trim();
  var m2 = document.querySelector('meta[name="velox-stripe-checkout"]');
  if (m2 && m2.content && m2.content.trim()) return m2.content.trim();
  return '';
}

function setCheckoutBusy(btn, busy, label) {
  if (!btn) return;
  if (btn.tagName === 'BUTTON') btn.disabled = !!busy;
  btn.style.pointerEvents = busy ? 'none' : '';
  btn.setAttribute('aria-busy', busy ? 'true' : 'false');
  if (label != null) btn.textContent = label;
}

async function startStripeCheckout(btn) {
  var cart = loadCart();
  if (!cart.length) {
    showToast('Your cart is empty');
    return;
  }

  var checkoutUrl = getStripeCheckoutEndpoint();
  if (!checkoutUrl) {
    showToast(
      'Checkout is not configured yet. Edit config.js: set EPH_STRIPE_CHECKOUT_URL to your Worker URL ending in /stripe/checkout, upload the site again, then try Checkout.'
    );
    return;
  }

  var prevLabel = btn ? btn.textContent : '';
  setCheckoutBusy(btn, true, 'Redirecting…');

  var base = window.location.origin + window.location.pathname.replace(/\/[^\/]*$/, '/');
  var payload = {
    items: cart.map(function (item) { return { id: item.id, qty: item.qty }; }),
    success_url: base + 'contact.html?checkout=success',
    cancel_url: base + 'shop.html?checkout=cancelled'
  };

  try {
    var res = await fetch(checkoutUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      credentials: 'omit'
    });
    var raw = await res.text();
    var data = {};
    try {
      data = raw ? JSON.parse(raw) : {};
    } catch (parseErr) {
      data = {};
    }
    if (!res.ok || !data.url) {
      var errMsg = (data && data.error) ? String(data.error) : '';
      if (!errMsg) {
        if (res.status === 404) {
          errMsg =
            'Checkout service not found. In config.js set EPH_STRIPE_CHECKOUT_URL to your live Worker URL (…workers.dev/stripe/checkout).';
        } else {
          errMsg = 'Checkout failed (HTTP ' + res.status + ').';
        }
      }
      throw new Error(errMsg);
    }
    window.location.href = data.url;
  } catch (err) {
    console.error('Stripe checkout error:', err);
    showToast(err && err.message ? err.message : 'Checkout failed. Please try again.');
    setCheckoutBusy(btn, false, prevLabel || 'Checkout');
  }
}

function initStripeCheckout() {
  var btn = document.querySelector(CHECKOUT_BTN_SELECTOR);
  if (!btn || btn.dataset.checkoutBound === '1') return;
  btn.dataset.checkoutBound = '1';
  btn.addEventListener('click', function (e) {
    e.preventDefault();
    startStripeCheckout(btn);
  });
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
  var labels = { bestseller:'BEST SELLER', instock:'In stock', hot:'High demand' };
  var classes = { bestseller:'badge-bestseller', instock:'badge-instock', hot:'badge-hot' };
  return '<div class="pcard-badges"><span class="badge ' + (classes[badge]||'') + '">' + (labels[badge]||badge) + '</span></div>';
}

/* ─── PRODUCT CARDS ───────────────────────────── */
function makeName(make) { return make === 'mercedes' ? 'Mercedes' : make.charAt(0).toUpperCase() + make.slice(1); }

function pcardPriceHtml(p) {
  var n = p.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var from = p.fromPrice ? 'From ' : '';
  return '<span class="pcard-price' + (p.fromPrice ? ' pcard-price--from' : '') + '">'
    + from + '<span class="pcard-price-num">$' + n + '</span> <span class="pcard-price-curr">USD</span></span>';
}

function pcardReviewsHtml(p) {
  if (p.reviews == null) return '';
  var r = p.rating != null ? Number(p.rating) : 5;
  var on = Math.round(r);
  var s = '<div class="pcard-rating" aria-label="Customer rating ' + r + ' out of 5, ' + p.reviews + ' reviews">'
    + '<span class="pcard-stars" aria-hidden="true">';
  for (var i = 1; i <= 5; i += 1) {
    s += '<span class="pcard-star' + (i <= on ? ' is-on' : '') + '">★</span>';
  }
  s += '</span> <span class="pcard-rev-count">(' + p.reviews + ')</span></div>';
  return s;
}

function cardHtml(p) {
  var safeAria = p.name.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  var photos = productPhotoUrls(p);
  var photosEnc = encodeURIComponent(JSON.stringify(photos));
  var thumbRow = '';
  if (photos.length > 1) {
    thumbRow += '<div class="pcard-thumb-row" role="tablist" aria-label="Alternate photos for ' + safeAria + '">';
    photos.forEach(function (url, idx) {
      var sep = url.indexOf('?') >= 0 ? '&' : '?';
      var tsrc = url + sep + 'w=200&auto=format&fit=crop&q=78';
      if (url.indexOf('images.pexels.com') !== -1) tsrc = url + (url.indexOf('?') >= 0 ? '&' : '?') + 'w=200&h=200&auto=compress&cs=tinysrgb&fit=crop';
      thumbRow += '<button type="button" class="pcard-thumb' + (idx === 0 ? ' is-active' : '') + '" role="tab" aria-selected="' + (idx === 0 ? 'true' : 'false') + '" data-idx="' + idx + '" tabindex="' + (idx === 0 ? '0' : '-1') + '"><img src="' + tsrc + '" alt="" loading="lazy"></button>';
    });
    thumbRow += '</div>';
  }
  var stockRow = (p.badge === 'instock' || p.badge === 'bestseller') ? '<div class="pcard-stock">In stock</div>' : '';
  return '<div class="pcard' + (p.cat === 'exhaust' ? ' pcard--exhaust' : '') + '" data-make="' + p.make + '" data-cat="' + p.cat + '" data-product-id="' + p.id + '" data-photos-enc="' + photosEnc + '">'
    + '<div class="pcard-img-wrap" role="button" tabindex="0" aria-label="Enlarge photo gallery: ' + safeAria + '">'
      + '<img class="pcard-hero-img" src="' + photos[0] + '" alt="' + p.name + '" loading="lazy">'
      + badgeHtml(p.badge)
      + thumbRow
      + '<div class="pcard-quick"><button type="button" class="btn-add" data-cart-id="' + p.id + '">Add to cart</button></div>'
    + '</div>'
    + '<div class="pcard-body">'
      + stockRow
      + '<span class="pcard-make">' + makeName(p.make) + '</span>'
      + '<h3 class="pcard-name">' + p.name + '</h3>'
      + pcardReviewsHtml(p)
      + '<p class="pcard-sub">' + p.sub + '</p>'
      + '<div class="pcard-foot">'
        + pcardPriceHtml(p)
        + '<button type="button" class="btn-add sm" data-cart-id="' + p.id + '">Add to cart</button>'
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
  var makes = ['audi', 'bmw', 'mercedes'];
  var html = '<div class="featured-rail" role="region" aria-label="Featured parts by marque">';
  makes.forEach(function(make) {
    var pick = PRODUCTS.filter(function(p) {
      return p.make === make && p.badge === 'bestseller';
    });
    if (pick.length < 4) {
      pick = PRODUCTS.filter(function(p) { return p.make === make; }).slice(0, 4);
    } else {
      pick = pick.slice(0, 4);
    }
    html += '<section class="featured-col" data-make="' + make + '" aria-label="' + makeName(make) + ' picks">'
      + '<header class="featured-col-head"><span class="featured-col-eyebrow">Featured</span>'
      + '<h3 class="featured-col-title">' + makeName(make) + '</h3>'
      + '<p class="featured-col-desc">Every photo in this column is ' + makeName(make) + '.</p></header>'
      + '<div class="featured-col-grid">' + pick.map(cardHtml).join('') + '</div></section>';
  });
  html += '</div>';
  grid.innerHTML = html;
}

/* ─── SHOP CHROME (breadcrumbs + category hero) ─ */
function updateShopChrome(activeMake, activeCat) {
  var here = document.getElementById('shop-bc-here');
  var title = document.getElementById('shop-hero-title');
  var lead = document.getElementById('shop-hero-lead');
  var bullets = document.getElementById('shop-cat-bullets');
  if (!here) return;
  var catNames = { all: 'Shop', grille: 'Grilles', carbon: 'Carbon Fibre', exhaust: 'Exhausts', downpipe: 'Downpipes', intake: 'Intakes', wheel: 'Wheels', steering: 'Steering Wheels' };
  if (activeCat === 'all') {
    here.textContent = activeMake === 'all' ? 'Shop' : makeName(activeMake) + ' — all parts';
  } else {
    var cn = catNames[activeCat] || 'Shop';
    here.textContent = (activeMake === 'all' ? '' : makeName(activeMake) + ' · ') + cn;
  }
  if (activeCat === 'exhaust' && title && lead) {
    title.textContent = 'Exhausts';
    lead.textContent = 'Valved and cat-back hardware for Audi, BMW, and Mercedes. Chassis and trim are confirmed before shipment. Contact us for a fitment check.';
    if (bullets) bullets.hidden = false;
  } else if (title && lead) {
    title.innerHTML = 'Find your <span class="page-hero-accent">upgrade.</span>';
    lead.textContent = 'Filter by brand and category to find the exact part for your car.';
    if (bullets) bullets.hidden = true;
  }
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
  updateShopChrome(activeMake, activeCat);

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
      updateShopChrome(activeMake, activeCat);
    });
  });

  if (window.location.hash === '#catalog-filters') {
    var anchor = document.getElementById('catalog-filters');
    if (anchor) {
      requestAnimationFrame(function () {
        anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }
}

/* ─── MOBILE NAV ──────────────────────────────── */
function initMobileNav() {
  var toggle = document.getElementById('nav-toggle');
  var nav    = document.getElementById('mobile-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function() {
    var isOpen = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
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
  if (!window._veloxCartAddDelegation) {
    window._veloxCartAddDelegation = true;
    document.addEventListener('click', function (e) {
      var addBtn = e.target.closest('.btn-add[data-cart-id]');
      if (!addBtn) return;
      var pid = addBtn.getAttribute('data-cart-id');
      if (!pid) return;
      e.preventDefault();
      e.stopPropagation();
      addToCart(pid);
    });
  }
  document.querySelectorAll('#cart-btn, #mobile-cart-btn').forEach(function(btn) {
    if (btn) btn.addEventListener('click', openCart);
  });
  var cb = document.getElementById('cart-close');
  if (cb) cb.addEventListener('click', closeCart);
  var ov = document.getElementById('cart-overlay');
  if (ov) ov.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (document.body.classList.contains('lightbox-open')) return;
    if (document.body.classList.contains('cart-open')) closeCart();
  });
  updateCartBadge();
}

/* ─── PRODUCT IMAGE LIGHTBOX ──────────────────── */
function ensureImgLightbox() {
  if (document.getElementById('img-lightbox')) return;
  var root = document.createElement('div');
  root.id = 'img-lightbox';
  root.className = 'img-lightbox';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = ''
    + '<div class="img-lightbox-backdrop" data-close="1"></div>'
    + '<div class="img-lightbox-panel">'
      + '<button type="button" class="img-lightbox-close" data-close="1" aria-label="Close preview">&times;</button>'
      + '<div class="img-lightbox-view">'
      + '<button type="button" class="img-lightbox-nav img-lightbox-prev" id="img-lightbox-prev" aria-label="Previous photo">&lsaquo;</button>'
      + '<img class="img-lightbox-img" id="img-lightbox-img" src="" alt="">'
      + '<button type="button" class="img-lightbox-nav img-lightbox-next" id="img-lightbox-next" aria-label="Next photo">&rsaquo;</button>'
      + '</div>'
      + '<div class="img-lightbox-thumbs" id="img-lightbox-thumbs" hidden></div>'
      + '<p class="img-lightbox-count" id="img-lightbox-count" hidden></p>'
      + '<div class="img-lightbox-meta">'
        + '<span class="img-lightbox-make" id="img-lightbox-make"></span>'
        + '<h3 class="img-lightbox-title" id="img-lightbox-title"></h3>'
        + '<p class="img-lightbox-sub" id="img-lightbox-sub"></p>'
      + '</div>'
    + '</div>';
  document.body.appendChild(root);

  var lbReturnFocus = null;
  var lbUrls = [];
  var lbIdx = 0;

  function hiResUrl(url) {
    try {
      var u = new URL(url, window.location.href);
      if (u.hostname.indexOf('images.unsplash.com') !== -1) {
        u.searchParams.set('w', '1600');
        u.searchParams.set('auto', 'format');
        u.searchParams.set('fit', 'max');
        u.searchParams.set('q', '88');
        return u.toString();
      }
      if (u.hostname.indexOf('images.pexels.com') !== -1) {
        u.searchParams.set('w', '1400');
        u.searchParams.set('auto', 'compress');
        u.searchParams.set('cs', 'tinysrgb');
        return u.toString();
      }
    } catch (err) { /* ignore */ }
    return url;
  }

  function renderLbThumbs() {
    var bar = document.getElementById('img-lightbox-thumbs');
    var cnt = document.getElementById('img-lightbox-count');
    var prev = document.getElementById('img-lightbox-prev');
    var next = document.getElementById('img-lightbox-next');
    if (!bar || !cnt) return;
    if (lbUrls.length <= 1) {
      bar.innerHTML = '';
      bar.hidden = true;
      cnt.hidden = true;
      if (prev) prev.style.visibility = 'hidden';
      if (next) next.style.visibility = 'hidden';
      return;
    }
    bar.hidden = false;
    cnt.hidden = false;
    cnt.textContent = 'Photo ' + (lbIdx + 1) + ' of ' + lbUrls.length;
    if (prev) prev.style.visibility = 'visible';
    if (next) next.style.visibility = 'visible';
    bar.innerHTML = lbUrls.map(function (url, i) {
      var sep = url.indexOf('?') >= 0 ? '&' : '?';
      var t = url + sep + 'w=120&auto=format&fit=crop&q=80';
      return '<button type="button" class="img-lightbox-thumb' + (i === lbIdx ? ' is-active' : '') + '" data-lb-idx="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="' + t + '" alt=""></button>';
    }).join('');
  }

  function showLbIndex(i) {
    var imgEl = document.getElementById('img-lightbox-img');
    if (!imgEl || !lbUrls.length) return;
    lbIdx = (i + lbUrls.length) % lbUrls.length;
    imgEl.src = hiResUrl(lbUrls[lbIdx]);
    renderLbThumbs();
  }

  function closeLb() {
    root.classList.remove('is-open');
    root.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    var i = document.getElementById('img-lightbox-img');
    if (i) i.removeAttribute('src');
    lbUrls = [];
    lbIdx = 0;
    if (lbReturnFocus && typeof lbReturnFocus.focus === 'function') {
      try { lbReturnFocus.focus(); } catch (err) { /* ignore */ }
    }
    lbReturnFocus = null;
  }

  function openLb(card) {
    lbReturnFocus = document.activeElement;
    var im = card.querySelector('.pcard-img-wrap .pcard-hero-img') || card.querySelector('.pcard-img-wrap img');
    var title = card.querySelector('.pcard-name');
    var sub = card.querySelector('.pcard-sub');
    var mk = card.querySelector('.pcard-make');
    var imgEl = document.getElementById('img-lightbox-img');
    if (!im || !imgEl) return;
    var enc = card.getAttribute('data-photos-enc');
    try {
      lbUrls = enc ? JSON.parse(decodeURIComponent(enc)) : [];
    } catch (err2) {
      lbUrls = [];
    }
    if (!lbUrls.length) lbUrls = [im.currentSrc || im.src];
    lbIdx = 0;
    var activeThumb = card.querySelector('.pcard-thumb.is-active');
    if (activeThumb) {
      var ix = parseInt(activeThumb.getAttribute('data-idx'), 10);
      if (!isNaN(ix) && ix >= 0 && ix < lbUrls.length) lbIdx = ix;
    }
    imgEl.src = hiResUrl(lbUrls[lbIdx]);
    imgEl.alt = im.alt || '';
    var mkEl = document.getElementById('img-lightbox-make');
    var tEl = document.getElementById('img-lightbox-title');
    var sEl = document.getElementById('img-lightbox-sub');
    if (mkEl) mkEl.textContent = mk ? mk.textContent : '';
    if (tEl) tEl.textContent = title ? title.textContent : '';
    if (sEl) sEl.textContent = sub ? sub.textContent : '';
    renderLbThumbs();
    root.classList.add('is-open');
    root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    root.querySelector('.img-lightbox-close').focus();
  }

  root.addEventListener('click', function (e) {
    if (e.target.getAttribute('data-close')) closeLb();
    var tj = e.target.closest('[data-lb-idx]');
    if (tj) {
      var j = parseInt(tj.getAttribute('data-lb-idx'), 10);
      if (!isNaN(j)) showLbIndex(j);
    }
  });

  var prevBtn = document.getElementById('img-lightbox-prev');
  var nextBtn = document.getElementById('img-lightbox-next');
  if (prevBtn) prevBtn.addEventListener('click', function (e) { e.stopPropagation(); showLbIndex(lbIdx - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function (e) { e.stopPropagation(); showLbIndex(lbIdx + 1); });

  document.addEventListener('keydown', function (e) {
    if (!root.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (lbUrls.length > 1 && e.key === 'ArrowLeft') { e.preventDefault(); showLbIndex(lbIdx - 1); }
    if (lbUrls.length > 1 && e.key === 'ArrowRight') { e.preventDefault(); showLbIndex(lbIdx + 1); }
  });

  document.addEventListener('click', function (e) {
    var wrap = e.target.closest('.pcard-img-wrap');
    if (!wrap || e.target.closest('button')) return;
    var card = wrap.closest('.pcard');
    if (card) openLb(card);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target.closest('.btn-add')) return;
    var wrap = e.target.closest('.pcard-img-wrap');
    if (!wrap) return;
    e.preventDefault();
    var card = wrap.closest('.pcard');
    if (card) openLb(card);
  });
}

/* ─── PRODUCT CARD THUMB STRIP (swap hero) ───── */
function initProductGalleryThumbs() {
  if (window._veloxPcardThumbs) return;
  window._veloxPcardThumbs = true;
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.pcard-thumb');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    var card = btn.closest('.pcard');
    if (!card) return;
    var wrap = card.querySelector('.pcard-img-wrap');
    var hero = wrap && wrap.querySelector('.pcard-hero-img');
    var enc = card.getAttribute('data-photos-enc');
    if (!hero || !enc) return;
    var urls;
    try {
      urls = JSON.parse(decodeURIComponent(enc));
    } catch (err) {
      return;
    }
    var idx = parseInt(btn.getAttribute('data-idx'), 10);
    if (isNaN(idx) || !urls[idx]) return;
    hero.src = urls[idx];
    card.querySelectorAll('.pcard-thumb').forEach(function (b, i) {
      var on = i === idx;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.setAttribute('tabindex', on ? '0' : '-1');
    });
  });
}

/* ─── HOME HERO: BRAND-MATCHED PREVIEW ────────── */
function initHeroBrandPreview() {
  var img = document.getElementById('hero-car-img');
  var cap = document.getElementById('hero-car-caption');
  var tabs = document.querySelectorAll('.hero-brand-tab');
  var tablist = document.getElementById('hero-brand-tabs');
  if (!img || !tabs.length) return;

  var order = ['audi', 'bmw', 'mercedes'];

  /* Each URL is a different asset so tabs never show the wrong marque; cache-bust on user change avoids stale bitmaps. */
  var shots = {
    audi: {
      src: 'images/audi-s4-honeycomb-grille-vehicle.png',
      alt: 'Audi S4 — front-end view with honeycomb grille',
      cap: 'Audi S4 — honeycomb sport grille upgrade.'
    },
    bmw: {
      src: 'images/bmw-m3-competition-kidney-grille-primary.png',
      alt: 'BMW M3 G80 front-end performance view',
      cap: 'BMW M3 G80 — front-end performance view.'
    },
    mercedes: {
      src: 'images/mercedes-amg-panamericana-grille-primary.png',
      alt: 'Mercedes-AMG C63 — Panamericana front grille (hero)',
      cap: 'Mercedes-AMG — Panamericana front grille upgrade.'
    }
  };

  function activate(brand, opts) {
    var silent = opts && opts.initial;
    var s = shots[brand];
    if (!s) return;
    img.src = silent ? s.src : s.src + (s.src.indexOf('?') >= 0 ? '&' : '?') + 'ix=' + Date.now();
    img.alt = s.alt;
    if (cap) cap.textContent = s.cap;
    tabs.forEach(function(t) {
      var on = t.getAttribute('data-brand') === brand;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
    });
  }

  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      activate(tab.getAttribute('data-brand'), null);
      tab.focus();
    });
  });

  /* Delegated fallback: keeps tabs working if direct listeners are interrupted. */
  document.addEventListener('click', function (e) {
    var tab = e.target.closest('.hero-brand-tab');
    if (!tab) return;
    var b = tab.getAttribute('data-brand');
    if (!b) return;
    activate(b, null);
  });

  if (tablist) {
    tablist.addEventListener('keydown', function (e) {
      var cur = document.querySelector('.hero-brand-tab.active');
      if (!cur) return;
      var i = order.indexOf(cur.getAttribute('data-brand'));
      if (i === -1) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        activate(order[(i + 1) % order.length], null);
        document.querySelector('.hero-brand-tab.active').focus();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        activate(order[(i - 1 + order.length) % order.length], null);
        document.querySelector('.hero-brand-tab.active').focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        activate(order[0], null);
        document.querySelector('.hero-brand-tab.active').focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        activate(order[order.length - 1], null);
        document.querySelector('.hero-brand-tab.active').focus();
      }
    });
  }

  var start = document.querySelector('.hero-brand-tab.active');
  activate(start ? start.getAttribute('data-brand') : 'bmw', { initial: true });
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
    if (!form.checkValidity()) {
      if (note) note.textContent = 'Please complete every field so we can confirm fitment and reply accurately.';
      return;
    }
    if (note) { note.textContent = 'Message sent. We will reply within 24 hours.'; }
    form.reset();
  });
}

/* ─── TORQ — Velox On-Road Query · local routing + optional HTTPS proxy ───── */
var ASSISTANT_PROXY_KEY = 'velox_assistant_proxy_url';

function assistantLocalAnswer(q) {
  var t = (q || '').toLowerCase();
  if (!t.trim()) {
    return 'Ask anything about Audi, BMW, or Mercedes upgrades — fitment, categories, or what to buy next. I can speak answers aloud if you turn voice on. For a written quote from a human, use Contact (we aim for under 24 hours).';
  }
  if (/fitment|vin|chassis|compatible|will it fit|wrong part|code|b9|g80|w205|w213|f30|8v|8y/.test(t)) {
    return 'Fitment is everything here. Tell us year, trim, and chassis in Contact before you buy — we confirm against supplier notes so you do not get the wrong hardware. Meanwhile, filter the shop with brand pills so photos stay true to each marque.';
  }
  if (/price|cost|how much|shipping|deliver|tax|dut/.test(t)) {
    return 'Every SKU shows live list pricing. Add to cart and checkout securely with Stripe (card, Apple Pay, Google Pay, and PayPal when enabled for your account/region).';
  }
  if (/return|refund|warranty|guarantee/.test(t)) {
    return 'We stand behind verified suppliers. Start any issue from Contact with your order details and photos — we coordinate exchanges or refunds case by case.';
  }
  if (/audi/.test(t)) return 'Audi upgrades live at shop.html?make=audi — grilles, carbon, exhaust, downpipes, intakes, and wheels, each with its own photo set.';
  if (/bmw|m3|m4|m2|g80|g82|g20|n55|s58/.test(t)) {
    return 'BMW catalog: shop.html?make=bmw — from M3 Competition grilles through S58 intakes and F30 N55 exhaust paths. Use category pills to narrow the list.';
  }
  if (/mercedes|merc|amg|benz|c63|e63|a45|m177|m139/.test(t)) {
    return 'Mercedes-AMG catalog: shop.html?make=mercedes — Panamericana grilles, M177 exhaust, M139 downpipes, and more, all photographed as Mercedes-only.';
  }
  if (/grille|grill|kidney|honeycomb|panamericana|radiator/.test(t)) {
    return 'Front grilles: shop.html?cat=grille — pick Audi, BMW, or Mercedes first so you never see mixed-brand imagery.';
  }
  if (/carbon|fiber|fibre|spoiler|diffuser|mirror/.test(t)) return 'Carbon and aero: shop.html?cat=carbon — mirror caps, splitters, diffusers, and spoilers.';
  if (/exhaust|cat-back|axle|tip|muffler/.test(t)) return 'Exhaust systems: shop.html?cat=exhaust — valved, titanium tips, and chassis-specific listings.';
  if (/downpipe|catless|catted|dp/.test(t)) return 'Downpipes: shop.html?cat=downpipe — race-only items are labeled; always confirm emissions rules locally.';
  if (/intake|filter|cold air|turbo inlet/.test(t)) return 'Intakes and filtration: shop.html?cat=intake — full systems and drop-in filters.';
  if (/wheel|rim|forged|alloy/.test(t)) return 'Aftermarket wheels: shop.html?cat=wheel — forged alloy sets of four with sizing confirmed per chassis. For our Alcantara and carbon steering wheels, see shop.html?cat=steering.';
  if (/3d|studio|orbit|preview|rotate/.test(t)) {
    return 'Use the shop filters and product photos for how parts look on each chassis — open any card to browse its gallery or enlarge in the lightbox.';
  }
  if (/photo|image|picture|gallery/.test(t)) {
    return 'Each product card has its own hero image plus unique alternates you can thumb through or open in the lightbox — we do not recycle the same photo across different SKUs.';
  }
  if (/steering|alcantara|steering wheel|sport wheel/.test(t)) {
    return 'Steering wheels are our flagship category — Alcantara and carbon fibre sport wheels for Audi (B9), BMW (G-series), and Mercedes-AMG (W205/W213). Each listing confirms the exact chassis. Browse at shop.html?cat=steering or contact us to confirm fitment for your VIN.';
  }
  if (/hello|hi|hey|thanks|thank you|morning|evening/.test(t)) {
    return 'Hey — TORQ here. I know Audi, BMW, and Mercedes aftermarket parts inside out, starting with our flagship Alcantara steering wheels. What chassis are you building on?';
  }
  return 'Euro Performance Haus specialises in aftermarket parts for Audi, BMW, and Mercedes — steering wheels, grilles, carbon fibre, exhausts, downpipes, intakes, and wheels. Browse at shop.html or use the filters. Describe your car in Contact for a tailored parts list within 24 hours.';
}

function torqEscapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initSpindle() {
  if (document.getElementById('spindle-root')) return;

  var root = document.createElement('div');
  root.id = 'spindle-root';
  root.className = 'spindle-root';
  root.setAttribute('aria-label', 'TORQ AI assistant');

  root.innerHTML = ''
    + '<button type="button" class="spindle-fab" id="spindle-fab" aria-expanded="false" aria-controls="spindle-panel" aria-label="Open TORQ assistant">'
    + '<span class="spindle-fab-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span>'
    + '<span>TORQ</span>'
    + '</button>'
    + '<div class="spindle-panel" id="spindle-panel" role="dialog" aria-modal="true" aria-labelledby="spindle-title" hidden>'
    + '<div class="spindle-head">'
    + '<div><h2 class="spindle-title" id="spindle-title">TORQ</h2><p class="spindle-tag">Parts assistant · optional voice</p></div>'
    + '<button type="button" class="spindle-close" id="spindle-close" aria-label="Close TORQ"><span aria-hidden="true">&times;</span></button>'
    + '</div>'
    + '<div class="spindle-body">'
    + '<div class="spindle-sheet-top">'
    + '<p class="spindle-intro">Ask about fitment or parts — browse the <a href="shop.html">shop</a>. Human quotes: <a href="contact.html">Contact</a>.</p>'
    + '<nav class="spindle-links" aria-label="Quick links">'
    + '<a class="spindle-chip" href="shop.html?make=audi">Audi</a>'
    + '<a class="spindle-chip" href="shop.html?make=bmw">BMW</a>'
    + '<a class="spindle-chip" href="shop.html?make=mercedes">Mercedes</a>'
    + '<a class="spindle-chip" href="shop.html#catalog-filters">All parts</a>'
    + '<a class="spindle-chip" href="contact.html">Contact</a>'
    + '</nav>'
    + '</div>'
    + '<div class="spindle-thread" id="spindle-thread" role="log" aria-relevant="additions" aria-live="polite" tabindex="-1"></div>'
    + '<div class="spindle-composer">'
    + '<div class="spindle-voice-row">'
    + '<label><input type="checkbox" id="spindle-tts" checked> Speak replies</label>'
    + '<button type="button" class="spindle-mic" id="spindle-mic" aria-pressed="false" title="Tap to speak">'
    + '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0014 0"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>'
    + ' Voice</button>'
    + '</div>'
    + '<form class="spindle-form" id="spindle-form" action="#" autocomplete="off">'
    + '<label class="spindle-sr-only" for="spindle-input">Ask TORQ</label>'
    + '<input type="text" id="spindle-input" maxlength="400" placeholder="e.g. Best steering wheel for G80 M3?" enterkeyhint="send">'
    + '<button type="submit" class="btn sm primary" id="spindle-submit">Send</button>'
    + '</form>'
    + '<details class="spindle-proxy"><summary>Advanced · live AI proxy URL</summary>'
    + '<p class="spindle-proxy-hint">Optional Cloudflare Worker: <code>POST {"question":"…"}</code> → <code>{"answer":"…"}</code>. Saved in this browser only.</p>'
    + '<input type="url" id="spindle-proxy-url" placeholder="https://your-worker.example/chat" autocomplete="off">'
    + '</details>'
    + '</div>'
    + '</div>'
    + '</div>';

  document.body.appendChild(root);

  var fab = document.getElementById('spindle-fab');
  var panel = document.getElementById('spindle-panel');
  var closeBtn = document.getElementById('spindle-close');
  var form = document.getElementById('spindle-form');
  var input = document.getElementById('spindle-input');
  var thread = document.getElementById('spindle-thread');
  var ttsCb = document.getElementById('spindle-tts');
  var micBtn = document.getElementById('spindle-mic');
  var proxyInput = document.getElementById('spindle-proxy-url');
  var submitBtn = document.getElementById('spindle-submit');

  try {
    if (proxyInput) proxyInput.value = localStorage.getItem(ASSISTANT_PROXY_KEY) || '';
  } catch (err) { /* ignore */ }

  function speak(text) {
    if (!ttsCb || !ttsCb.checked || !text) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.rate = 1;
      window.speechSynthesis.speak(u);
    } catch (err) { /* ignore */ }
  }

  function scrollThreadToEnd() {
    if (!thread) return;
    thread.scrollTop = thread.scrollHeight;
  }

  function removeTyping() {
    var t = document.getElementById('spindle-typing');
    if (t) t.remove();
  }

  function appendUserBubble(text) {
    if (!thread) return;
    thread.insertAdjacentHTML('beforeend', ''
      + '<div class="spindle-msg spindle-msg--user">'
      + '<span class="spindle-msg-label">You</span>'
      + '<div class="spindle-msg-body">' + torqEscapeHtml(text) + '</div>'
      + '</div>');
    scrollThreadToEnd();
  }

  function appendAssistantBubble(text, doSpeak) {
    if (!thread) return;
    removeTyping();
    thread.insertAdjacentHTML('beforeend', ''
      + '<div class="spindle-msg spindle-msg--assistant">'
      + '<span class="spindle-msg-label">TORQ</span>'
      + '<div class="spindle-msg-body">' + torqEscapeHtml(text) + '</div>'
      + '</div>');
    scrollThreadToEnd();
    if (doSpeak !== false) speak(text);
  }

  function showTyping() {
    if (!thread) return;
    removeTyping();
    thread.insertAdjacentHTML('beforeend', ''
      + '<div class="spindle-msg spindle-msg--typing" id="spindle-typing" aria-busy="true">'
      + '<span class="spindle-msg-label">TORQ</span>'
      + '<div class="spindle-typing-dots" aria-hidden="true"><span></span><span></span><span></span></div>'
      + '</div>');
    scrollThreadToEnd();
  }

  function openSpindle() {
    root.classList.add('is-open');
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    fab.setAttribute('aria-label', 'Close TORQ');
    setTimeout(function () {
      if (input) input.focus();
      scrollThreadToEnd();
    }, 50);
  }

  function closeSpindle() {
    root.classList.remove('is-open');
    panel.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-label', 'Open TORQ');
    try { window.speechSynthesis.cancel(); } catch (err) { /* ignore */ }
    if (fab) fab.focus();
  }

  function toggleSpindle() {
    if (root.classList.contains('is-open')) closeSpindle();
    else openSpindle();
  }

  if (fab) fab.addEventListener('click', function (e) {
    e.stopPropagation();
    toggleSpindle();
  });
  if (closeBtn) closeBtn.addEventListener('click', closeSpindle);

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!root.classList.contains('is-open')) return;
    closeSpindle();
  });

  if (proxyInput) {
    proxyInput.addEventListener('change', function () {
      try {
        localStorage.setItem(ASSISTANT_PROXY_KEY, proxyInput.value.trim());
      } catch (err) { /* ignore */ }
    });
  }

  var rec = null;
  if (micBtn && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
    rec = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = function (ev) {
      var t = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
      if (input && t) {
        input.value = t;
        setTimeout(function () { runAssistant(t); }, 120);
      }
      micBtn.classList.remove('is-listening');
      micBtn.setAttribute('aria-pressed', 'false');
    };
    rec.onerror = function () {
      micBtn.classList.remove('is-listening');
      micBtn.setAttribute('aria-pressed', 'false');
    };
    rec.onend = function () {
      micBtn.classList.remove('is-listening');
      micBtn.setAttribute('aria-pressed', 'false');
    };
    micBtn.addEventListener('click', function () {
      try {
        if (micBtn.classList.contains('is-listening')) {
          rec.stop();
          return;
        }
        micBtn.classList.add('is-listening');
        micBtn.setAttribute('aria-pressed', 'true');
        rec.start();
      } catch (err) {
        micBtn.classList.remove('is-listening');
      }
    });
  } else if (micBtn) {
    micBtn.disabled = true;
    micBtn.title = 'Voice input not supported in this browser';
  }

  function runAssistant(q) {
    var question = (q || '').trim();
    if (!question) return;

    appendUserBubble(question);
    if (input) input.value = '';

    var proxy = proxyInput ? proxyInput.value.trim() : '';
    if (proxy && /^https:\/\//i.test(proxy)) {
      if (submitBtn) submitBtn.disabled = true;
      showTyping();
      fetch(proxy, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ question: question })
      })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        })
        .then(function (data) {
          var ans = (data && (data.answer || data.reply || data.text || data.message)) || '';
          if (!ans) throw new Error('Empty answer');
          appendAssistantBubble(String(ans), true);
        })
        .catch(function () {
          appendAssistantBubble(assistantLocalAnswer(question) + ' (Live proxy unavailable — answered locally.)', true);
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
      return;
    }
    appendAssistantBubble(assistantLocalAnswer(question), true);
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      runAssistant(input ? input.value : '');
    });
  }
}

/* ─── INIT ────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {
  initCart();
  initStripeCheckout();
  initMobileNav();
  initFilters();
  renderFeatured();
  ensureImgLightbox();
  initHeroBrandPreview();
  initContactForm();
  initSpindle();
  initProductGalleryThumbs();
  initPhase2Enhancements();

});

/* ═══════════════════════════════════════════════════════════════
   PHASE 2 — DYNAMIC UI & ERROR HANDLING
   Build: 2026-04-29
   Modules:
     1. Dynamic Header — updates shop title from URL ?make= param
     2. Smart Image Fallback — replaces broken images gracefully
     3. Friendly Error Boundary — shows a message if grid is empty
   ═══════════════════════════════════════════════════════════════ */

function initPhase2Enhancements() {

  /* ── 1. DYNAMIC HEADER LOGIC ──────────────────────────────────
     Reads ?make= from the URL and updates the shop hero title.
     Targets #shop-hero-title (the real ID used in shop.html).
     Also updates the page <title> for browser tab clarity.
  ─────────────────────────────────────────────────────────────── */
  (function dynamicHeader() {
    var params = new URLSearchParams(window.location.search);
    var make   = params.get('make');
    if (!make || make === 'all') return;

    var makeLabels = { audi: 'Audi', bmw: 'BMW', mercedes: 'Mercedes-Benz' };
    var label = makeLabels[make.toLowerCase()] || make.toUpperCase();

    // Update hero title on shop page
    var heroTitle = document.getElementById('shop-hero-title');
    if (heroTitle) {
      heroTitle.innerHTML = 'Premium <span class="page-hero-accent">' + label + '</span> Collection';
    }

    // Update browser tab title
    var catParam = params.get('cat');
    var catLabel = catParam && catParam !== 'all' ? ' — ' + catParam.charAt(0).toUpperCase() + catParam.slice(1) : '';
    document.title = label + catLabel + ' | Euro Performance Haus';
  }());


  /* ── 2. SMART IMAGE FALLBACK ──────────────────────────────────
     Adds an onerror handler to every <img> on the page.
     If an image fails to load (404, network error, etc.) it
     swaps in a branded placeholder instead of showing a broken
     icon. Uses placehold.co (actively maintained, no watermark).
     Re-runs after every renderProducts() call so new cards
     created dynamically also get the fallback.
  ─────────────────────────────────────────────────────────────── */
  function applyImageFallbacks() {
    document.querySelectorAll('img').forEach(function (img) {
      if (img.dataset.fallbackBound === '1') return;
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', function () {
        if (this.src.indexOf('placehold.co') !== -1) return; // prevent loop
        this.src = 'https://placehold.co/600x400/f5f5f7/aeaeb2?text=Image+Coming+Soon';
        this.classList.add('fallback-img');
        this.style.objectFit = 'contain';
        this.style.padding   = '20px';
      });
    });
  }

  applyImageFallbacks();

  // Re-apply after every renderProducts() so dynamically added cards are covered
  var _origRender = window.renderProducts;
  if (typeof _origRender === 'function') {
    window.renderProducts = function () {
      _origRender.apply(this, arguments);
      requestAnimationFrame(applyImageFallbacks);
    };
  }


  /* ── 3. FRIENDLY ERROR BOUNDARY ──────────────────────────────
     Watches the product grid after each filter change.
     If filtering produces 0 results, the existing #no-results
     element already handles that — this adds a richer fallback
     for the case where the grid itself fails to populate due to
     a JS error or empty PRODUCTS[] data.
     Targets #product-grid (the real ID used in shop.html).
  ─────────────────────────────────────────────────────────────── */
  function checkGridHealth() {
    var grid   = document.getElementById('product-grid');
    var noRes  = document.getElementById('no-results');
    if (!grid) return;

    // If grid is empty AND no-results is already visible, standard flow handled it
    if (noRes && noRes.style.display !== 'none' && noRes.style.display !== '') return;

    // If grid has no children and no-results is hidden, something went wrong
    if (grid.children.length === 0 && typeof PRODUCTS !== 'undefined' && PRODUCTS.length > 0) {
      grid.innerHTML = [
        '<div class="error-notice" style="grid-column:1/-1;text-align:center;padding:60px 20px;">',
          '<h3 style="font-size:20px;font-weight:700;margin-bottom:12px;color:#1d1d1f;">',
            'Inventory Temporarily Offline',
          '</h3>',
          '<p style="color:#6e6e73;font-size:15px;margin-bottom:20px;">',
            'We\'re having trouble loading parts right now. Please try again.',
          '</p>',
          '<button onclick="location.reload()" style="',
            'background:#1d1d1f;color:#fff;border:none;padding:12px 28px;',
            'border-radius:980px;font-size:15px;font-weight:600;cursor:pointer;">',
            'Refresh Gallery',
          '</button>',
        '</div>',
      ].join('');
    }
  }

  // Run once on load (for shop page)
  setTimeout(checkGridHealth, 800);

  // Hook into renderProducts so it checks after each filter too
  var _origRender2 = window.renderProducts;
  if (typeof _origRender2 === 'function') {
    window.renderProducts = function () {
      _origRender2.apply(this, arguments);
      setTimeout(checkGridHealth, 200);
    };
  }

}
