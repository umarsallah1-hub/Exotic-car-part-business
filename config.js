/* Euro Performance Haus — runtime config (load order: before the main inline script)
 *
 * After deploying the Worker (cloudflare-worker): Cloudflare dashboard → Workers → * your worker → copy the HTTPS URL.
 *
 * Stripe Checkout — append /stripe/checkout, e.g.:
 *   https://euro-performance-haus-assistant.<subdomain>.workers.dev/stripe/checkout
 *
 * Gus chat — same worker host, append /chat, e.g.:
 *   https://euro-performance-haus-assistant.<subdomain>.workers.dev/chat
 *
 * If you only set EPH_STRIPE_CHECKOUT_URL (…/stripe/checkout), Gus automatically uses
 * the same host with /chat — you do not need a second URL unless you split services.
 *
 * Gus always works from stripe-catalog.json on the site (no keys). Worker is optional
 * for full Claude replies when you deploy it and set URLs above.
 */
/* Paste your Worker URLs after deploy (same host for Stripe + Gus is fine). Example:
 *   window.EPH_STRIPE_CHECKOUT_URL = 'https://euro-performance-haus-assistant.YOUR_SUBDOMAIN.workers.dev/stripe/checkout';
 *   Gus chat is then auto-derived as …/chat from that URL. Or set EPH_TORQ_CHAT_URL directly to …/chat
 */
window.EPH_STRIPE_CHECKOUT_URL = '';
/* Legacy alias — set to the same URL if older references exist */
window.VELOX_STRIPE_CHECKOUT_URL = '';

/* Optional override. Leave empty to auto-derive …/chat from the Stripe checkout URL above. */
window.EPH_TORQ_CHAT_URL = '';
window.VELOX_TORQ_CHAT_URL = '';

/* Stock scanner key.
 * Uses Finnhub demo mode by default so it runs immediately without setup.
 * Replace 'demo' with your real key later for full symbol coverage + limits.
 */
window.EPH_FINNHUB_API_KEY = 'demo';
