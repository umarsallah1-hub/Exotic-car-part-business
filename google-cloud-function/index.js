/**
 * Velox Steer — Car Assistant proxy (Google Cloud Functions Gen2 / HTTP)
 *
 * Same contract as Cloudflare worker (Torsion-3):
 *   POST { "question": "…", "messages": [ { "role": "user"|"assistant", "content": "…" }, … ] }  →  { "answer": "…" }
 *
 * Env vars (set in Cloud Console or deploy flags):
 *   OPENAI_API_KEY   (required)
I was working *   OPENAI_MODEL     (optional, default gpt-4o)
 *   ALLOWED_ORIGINS  (optional, comma-separated; if unset, reflects request Origin)
 */

const functions = require('@google-cloud/functions-framework');

const SYSTEM = [
  'You are "Torsion-3", the Velox Steer neural co-pilot. Velox Steer sells aftermarket and performance parts (not OEM factory parts) for Audi, BMW, and Mercedes-Benz: grilles, carbon aero, exhaust, downpipes, intakes, wheels, Alcantara steering wheels, fitment advice, and the in-browser 3D studio preview (stylized, not factory CAD).',
  'Be direct, professional, and safety-aware (e.g. track-only parts, emissions rules for downpipes, airbag/clock-spring work on steering).',
  'When unsure on fitment, say to confirm year, trim, and chassis (VIN window) and use the Contact form.',
  'If asked for order-specific price, lead time, or live inventory, say the storefront shows list pricing and a human quotes shipping from Contact.',
  "Do not claim to read the user's screen, cart, or inventory unless the message explicitly provides that data.",
  'Use Markdown sparingly: short lists are OK. No preambles like "As an AI…".'
].join(' ');

function applyCors(req, res) {
  var origin = req.get('Origin') || '';
  var allowed = (process.env.ALLOWED_ORIGINS || '*').trim();
  var allow = origin || '*';
  if (allowed !== '*') {
    var list = allowed.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (origin && list.indexOf(origin) !== -1) allow = origin;
    else if (!origin && list.length) allow = list[0];
    else if (list.length) allow = list[0];
  }
  res.set('Access-Control-Allow-Origin', allow);
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type, Accept');
  res.set('Access-Control-Max-Age', '86400');
}

functions.http('assistant', async function (req, res) {
  applyCors(req, res);

  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Use POST with JSON { "question": "…" }' });
    return;
  }

  var key = process.env.OPENAI_API_KEY;
  if (!key) {
    res.status(500).json({ error: 'Set OPENAI_API_KEY on the function' });
    return;
  }

  var question = '';
  var body = {};
  try {
    body = typeof req.body === 'object' && req.body ? req.body : {};
    question = String(body.question || body.q || body.message || '').trim().slice(0, 4000);
  } catch (e) {
    res.status(400).json({ error: 'Invalid body' });
    return;
  }

  if (!question) {
    res.status(400).json({ error: 'Missing "question" field' });
    return;
  }

  var model = process.env.OPENAI_MODEL || 'gpt-4o';

  var apiMessages = [{ role: 'system', content: SYSTEM }];
  var prior = body.messages;
  if (Array.isArray(prior) && prior.length) {
    for (var j = 0; j < prior.length; j += 1) {
      var m = prior[j];
      if (!m || !m.role || m.content == null) continue;
      var role = String(m.role).toLowerCase();
      if (role !== 'user' && role !== 'assistant') continue;
      var c = String(m.content).trim().slice(0, 12000);
      if (!c) continue;
      apiMessages.push({ role: role, content: c });
    }
  }
  if (apiMessages.length === 1) {
    apiMessages.push({ role: 'user', content: question });
  } else {
    var last = apiMessages[apiMessages.length - 1];
    if (!last || last.role !== 'user' || last.content !== question) {
      apiMessages.push({ role: 'user', content: question });
    }
  }
  if (apiMessages.length > 24) {
    apiMessages = [apiMessages[0]].concat(apiMessages.slice(-23));
  }

  var openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + key
    },
    body: JSON.stringify({
      model: model,
      temperature: 0.35,
      max_tokens: 1800,
      messages: apiMessages
    })
  });

  var raw = await openaiRes.text();
  if (!openaiRes.ok) {
    res.status(502).json({ error: 'Upstream model error', detail: raw.slice(0, 500) });
    return;
  }

  var data;
  try {
    data = JSON.parse(raw);
  } catch (e) {
    res.status(502).json({ error: 'Bad upstream JSON' });
    return;
  }

  var answer =
    data.choices &&
    data.choices[0] &&
    data.choices[0].message &&
    data.choices[0].message.content
      ? String(data.choices[0].message.content).trim()
      : '';

  if (!answer) {
    res.status(502).json({ error: 'Empty model response' });
    return;
  }

  res.status(200).json({ answer: answer });
});
