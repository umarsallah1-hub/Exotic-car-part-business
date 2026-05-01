// Entry point: bootstraps every UI module after DOM is ready.
// Each init() is idempotent and a no-op when its target nodes are absent,
// so the same bundle works on every page.

import * as Cart        from './core/cart.js';
import * as cartDrawer  from './ui/cart-drawer.js';
import * as checkout    from './ui/checkout.js';
import * as nav         from './ui/nav.js';
import * as filters     from './ui/product-card.js';
import * as lightbox    from './ui/lightbox.js';
import * as hero        from './ui/hero.js';
import * as contact     from './ui/contact-form.js';
import * as torq        from './features/torq.js';

// Build tag retained for ops parity with previous script.js.
globalThis.VELOX_STEER_BUILD = '2026-04-27-no-studio-hero-clicks';

// Legacy globals: inline onclick handlers in any older HTML still expect these.
// Cart-drawer no longer emits inline onclick, but expose for backwards compat.
globalThis.addToCart      = cartDrawer.addToCart;
globalThis.removeFromCart = Cart.remove;
globalThis.changeQty      = Cart.changeQty;

document.addEventListener('DOMContentLoaded', () => {
  cartDrawer.init();
  checkout.init();
  nav.init();
  filters.initFilters();
  filters.renderFeatured();
  filters.initThumbStrip();
  lightbox.init();
  hero.init();
  contact.init();
  torq.init();
});