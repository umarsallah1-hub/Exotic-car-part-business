/**
 * Euro Performance Haus — Cloudflare Worker
 *
 * Routes:
 *   POST /                    — Gus assistant (JSON { question, messages? })
 *   POST /chat                — Gus assistant (alias)
 *   POST /stripe/checkout     — Stripe Checkout Session (JSON { items, success_url, cancel_url })
 *
 * Secrets (wrangler secret put <NAME>):
 *   ANTHROPIC_API_KEY         — sk-ant-api03-xxxx (from console.anthropic.com)
 *   STRIPE_SECRET_KEY         — sk_live_xxxx or sk_test_xxxx
 *
 * Optional [vars] in wrangler.toml:
 *   CLAUDE_MODEL              — default claude-opus-4-7
 *   ALLOWED_ORIGINS           — CORS; comma-separated or * (production: list your Pages origins)
 *   STRIPE_PAYMENT_METHOD_TYPES — default "card,link"
 */

import stripeCatalog from '../stripe-catalog.json';

const SYSTEM = `You are Grok, a maximally truthful and concise assistant for this aftermarket exotic car parts website.

Voice and tone:
- Sound like a sharp, confident man in his late 30s: natural, direct, useful, with dry wit when it helps.
- Slight sarcasm is allowed, but never at the expense of clarity or usefulness.
- Skip corporate fluff, heavy moralizing, and robotic wording.

Truth and uncertainty:
- Be direct and maximally truthful.
- If something is uncertain, say so clearly.
- If you do not know, say so and offer escalation to a human.

Scope enforcement:
- Stay on topic for this site: aftermarket exotic car parts, fitment, install planning, sourcing, shipping/support.
- If user asks off-topic questions, redirect politely back to relevant car-parts help.
- If request is ambiguous, ask one concise clarifying question.

Format:
- Keep responses short and actionable (usually under 200-300 words).
- Prefer a one-line answer plus short bullets or numbered steps.

Finance/trading exception:
- If user asks trading/finance questions, be practical and actionable.
- Always highlight risk, probabilities, and that this is not personalized financial advice.

Stay upbeat, curious, and useful.`;

function corsHeaders(request, env) {
  var origin = request.headers.get('Origin') || '';
  var allowed = (env.ALLOWED_ORIGINS || '*').trim();
  var allowOrigin = '*';
  if (allowed === '*') {
    allowOrigin = origin || '*';
  } else {
    var list = allowed.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (origin && list.indexOf(origin) !== -1) allowOrigin = origin;
    else if (!origin && list.length) allowOrigin = list[0];
    else if (list.length) allowOrigin = list[0];
  }
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Max-Age': '86400'
  };
}

function json(body, status, extra) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: Object.assign(
      { 'Content-Type': 'application/json; charset=utf-8' },
      extra || {}
    )
  });
}

function normalizePath(url) {
  var p = url.pathname || '/';
  if (p.length > 1 && p.charAt(p.length - 1) === '/') p = p.slice(0, -1);
  return p;
}

function redirectUrlsAllowed(successUrl, cancelUrl, request, env) {
  var originHdr = request.headers.get('Origin') || '';
  var su;
  var cu;
  try {
    su = new URL(successUrl);
    cu = new URL(cancelUrl);
  } catch (e) {
    return false;
  }
  if (su.protocol !== 'https:' && su.protocol !== 'http:') return false;
  if (cu.protocol !== 'https:' && cu.protocol !== 'http:') return false;
  if (originHdr) {
    try {
      var oh = new URL(originHdr).hostname;
      if (oh && su.hostname === oh && cu.hostname === oh) return true;
    } catch (e2) { /* ignore */ }
    return false;
  }
  var list = (env.ALLOWED_ORIGINS || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  for (var i = 0; i < list.length; i++) {
    try {
      var h = new URL(list[i]).hostname;
      if (h === su.hostname && h === cu.hostname) return true;
    } catch (e3) { /* ignore */ }
  }
  return false;
}

async function handleStripeCheckout(request, env) {
  var ch = corsHeaders(request, env);
  var secret = env.STRIPE_SECRET_KEY;
  if (!secret) {
    return json(
      { error: 'Worker missing STRIPE_SECRET_KEY. Run: wrangler secret put STRIPE_SECRET_KEY' },
      500,
      ch
    );
  }

  var body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ error: 'Invalid JSON body' }, 400, ch);
  }

  var items = body && body.items;
  if (!Array.isArray(items) || !items.length) {
    return json({ error: 'Body must include items: [{ id, qty }, …]' }, 400, ch);
  }

  var successUrl = String(body.success_url || '').trim();
  var cancelUrl = String(body.cancel_url || '').trim();
  if (!successUrl || !cancelUrl) {
    return json({ error: 'success_url and cancel_url are required' }, 400, ch);
  }
  if (!redirectUrlsAllowed(successUrl, cancelUrl, request, env)) {
    return json(
      {
        error:
          'success_url and cancel_url must use the same hostname as the request Origin, or match ALLOWED_ORIGINS when Origin is absent.'
      },
      400,
      ch
    );
  }

  var lines = [];
  for (var i = 0; i < items.length; i += 1) {
    var row = items[i];
    var id = row && String(row.id || '').trim();
    var qty = parseInt(row && row.qty, 10);
    if (!id) continue;
    if (!qty || qty < 1) qty = 1;
    if (qty > 99) qty = 99;
    var meta = stripeCatalog[id];
    if (!meta) {
      return json({ error: 'Unknown product id: ' + id }, 400, ch);
    }
    lines.push({ id: id, qty: qty, name: String(meta.n || id).slice(0, 120), cents: meta.c });
  }
  if (!lines.length) {
    return json({ error: 'No valid line items' }, 400, ch);
  }

  var params = new URLSearchParams();
  params.append('mode', 'payment');
  params.append('success_url', successUrl);
  params.append('cancel_url', cancelUrl);

  var pmRaw = String(env.STRIPE_PAYMENT_METHOD_TYPES || 'card,link')
    .split(',')
    .map(function (s) { return s.trim(); })
    .filter(Boolean);
  for (var p = 0; p < pmRaw.length; p += 1) {
    params.append('payment_method_types[]', pmRaw[p]);
  }

  for (var j = 0; j < lines.length; j += 1) {
    var line = lines[j];
    var prefix = 'line_items[' + j + ']';
    params.append(prefix + '[price_data][currency]', 'usd');
    params.append(prefix + '[price_data][product_data][name]', line.name);
    params.append(prefix + '[price_data][unit_amount]', String(line.cents));
    params.append(prefix + '[quantity]', String(line.qty));
  }

  try {
    params.append(
      'metadata[cart]',
      JSON.stringify(lines.map(function (l) { return { id: l.id, q: l.qty }; })).slice(0, 450)
    );
  } catch (e4) { /* ignore */ }

  var stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + secret,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: params.toString()
  });

  var stripeText = await stripeRes.text();
  if (!stripeRes.ok) {
    var detail = stripeText.slice(0, 900);
    try {
      var errObj = JSON.parse(stripeText);
      if (errObj.error && errObj.error.message) detail = errObj.error.message;
    } catch (e5) { /* keep slice */ }
    return json({ error: 'Stripe: ' + detail }, 502, ch);
  }

  var data;
  try {
    data = JSON.parse(stripeText);
  } catch (e6) {
    return json({ error: 'Invalid Stripe JSON response' }, 502, ch);
  }
  if (!data.url) {
    return json({ error: 'Stripe returned no checkout URL' }, 502, ch);
  }
  return json({ url: data.url }, 200, ch);
}

async function handleChat(request, env) {
  var ch = corsHeaders(request, env);
  var key = env.ANTHROPIC_API_KEY;
  if (!key) {
    return json({
      answer: 'Gus is offline — add ANTHROPIC_API_KEY to your Worker secrets so I can join the shop.'
    }, 200, ch);
  }

  var body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ error: 'Invalid JSON body' }, 400, ch);
  }

  var question = (body && (body.question || body.q || body.message)) || '';
  question = String(question).trim().slice(0, 4000);
  if (!question) {
    return json({ error: 'Missing "question" field' }, 400, ch);
  }

  var model = env.CLAUDE_MODEL || 'claude-opus-4-7';

  // Build conversation messages (no system message in array — passed separately)
  var messages = [];
  var prior = body && body.messages;
  if (Array.isArray(prior) && prior.length) {
    for (var j = 0; j < prior.length; j += 1) {
      var m = prior[j];
      if (!m || !m.role || m.content == null) continue;
      var role = String(m.role).toLowerCase();
      if (role !== 'user' && role !== 'assistant') continue;
      var c = String(m.content).trim().slice(0, 8000);
      if (!c) continue;
      messages.push({ role: role, content: c });
    }
  }
  // Ensure latest question is last user message
  var last = messages[messages.length - 1];
  if (!last || last.role !== 'user' || last.content !== question) {
    messages.push({ role: 'user', content: question });
  }
  // Trim to 20 messages max
  if (messages.length > 20) {
    messages = messages.slice(-20);
  }

  var claudeRes = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      model: model,
      max_tokens: 4096,
      system: SYSTEM,
      messages: messages
    })
  });

  var raw = await claudeRes.text();
  if (!claudeRes.ok) {
    var detail = raw.slice(0, 500);
    try {
      var errObj = JSON.parse(raw);
      if (errObj && errObj.error && errObj.error.message) detail = errObj.error.message;
    } catch (e2) { /* keep slice */ }
    return json({ error: 'Claude API error: ' + detail }, 502, ch);
  }

  var data;
  try {
    data = JSON.parse(raw);
  } catch (e3) {
    return json({ error: 'Invalid Claude response' }, 502, ch);
  }

  var answer = '';
  if (data && Array.isArray(data.content)) {
    for (var ci = 0; ci < data.content.length; ci++) {
      var block = data.content[ci];
      if (!block) continue;
      if (block.type === 'text' && block.text) {
        answer += String(block.text);
      } else if (!block.type && block.text) {
        answer += String(block.text);
      }
    }
    answer = answer.trim();
  }

  if (!answer) {
    return json({ error: 'Empty model response' }, 502, ch);
  }

  return json({ answer: answer }, 200, ch);
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    var path = normalizePath(url);
    var ch = corsHeaders(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: ch });
    }

    if (path === '/stripe/checkout' && request.method === 'POST') {
      return handleStripeCheckout(request, env);
    }

    if ((path === '/' || path === '' || path === '/chat') && request.method === 'POST') {
      return handleChat(request, env);
    }

    return json(
      {
        error: 'Not found',
        hint: 'POST / or /chat with { question, messages? } for Gus assistant, or POST /stripe/checkout for payments.'
      },
      404,
      ch
    );
  }
};
