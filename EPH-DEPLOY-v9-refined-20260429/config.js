/* Euro Performance Haus — runtime config (load order: before the main inline script)
 *
 * After deploying the Worker (cloudflare-worker): Cloudflare dashboard → Workers →
 * your worker → copy the HTTPS URL, append /stripe/checkout
 *
 * Example:
 *   https://euro-performance-haus-assistant.<your-subdomain>.workers.dev/stripe/checkout
 */
window.EPH_STRIPE_CHECKOUT_URL = '';
/* Legacy alias — set to the same URL if older references exist */
window.VELOX_STRIPE_CHECKOUT_URL = '';
