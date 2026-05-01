const els = {
  apiKey: document.getElementById("apiKey"),
  symbols: document.getElementById("symbols"),
  threshold: document.getElementById("threshold"),
  refreshSeconds: document.getElementById("refreshSeconds"),
  startBtn: document.getElementById("startBtn"),
  stopBtn: document.getElementById("stopBtn"),
  status: document.getElementById("status"),
  marketStatus: document.getElementById("marketStatus"),
  lastScan: document.getElementById("lastScan"),
  highTicker: document.getElementById("highTicker"),
  lowTicker: document.getElementById("lowTicker")
};

const STORAGE_KEY = "eph_stock_scanner_settings_v1";

const state = {
  apiKey: "",
  symbols: [],
  thresholdPct: 1,
  refreshMs: 20000,
  quoteMap: new Map(),
  ws: null,
  quoteTimer: null,
  running: false
};

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (_) {
    return {};
  }
}

function saveSettings() {
  const payload = {
    apiKey: els.apiKey.value.trim(),
    symbols: els.symbols.value.trim(),
    threshold: els.threshold.value,
    refreshSeconds: els.refreshSeconds.value,
    autoStart: true
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (_) {
    // no-op
  }
}

function applySettings() {
  const settings = loadSettings();
  const fromWindow = typeof window !== "undefined" ? (window.EPH_FINNHUB_API_KEY || "") : "";
  if (typeof settings.apiKey === "string" && settings.apiKey) els.apiKey.value = settings.apiKey;
  if (!els.apiKey.value && typeof fromWindow === "string" && fromWindow.trim()) els.apiKey.value = fromWindow.trim();
  if (typeof settings.symbols === "string" && settings.symbols) els.symbols.value = settings.symbols;
  if (settings.threshold != null) els.threshold.value = String(settings.threshold);
  if (settings.refreshSeconds != null) els.refreshSeconds.value = String(settings.refreshSeconds);
}

function isDemoKey(key) {
  return String(key || "").trim().toLowerCase() === "demo";
}

function setStatus(text) {
  els.status.textContent = text;
}

function isUsMarketOpen(now = new Date()) {
  const estText = now.toLocaleString("en-US", { timeZone: "America/New_York", hour12: false });
  const estDate = new Date(estText);
  const day = estDate.getDay();
  if (day === 0 || day === 6) return false;

  const mins = estDate.getHours() * 60 + estDate.getMinutes();
  const openMins = 9 * 60 + 30;
  const closeMins = 16 * 60;
  return mins >= openMins && mins <= closeMins;
}

function updateMarketStatus() {
  els.marketStatus.textContent = isUsMarketOpen() ? "Open" : "Closed";
}

function parseSymbols(raw) {
  return [...new Set(raw.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean))];
}

async function fetchQuote(symbol) {
  const url = `https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(symbol)}&token=${encodeURIComponent(state.apiKey)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Quote request failed for ${symbol}`);
  const data = await res.json();
  if (typeof data.c !== "number" || typeof data.h !== "number" || typeof data.l !== "number") {
    throw new Error(`Invalid quote data for ${symbol}`);
  }
  return {
    symbol,
    current: data.c,
    high: data.h,
    low: data.l,
    prevClose: data.pc
  };
}

async function refreshQuotes() {
  if (!state.running) return;
  updateMarketStatus();
  setStatus("Scanning symbols...");

  const results = await Promise.allSettled(state.symbols.map((s) => fetchQuote(s)));
  results.forEach((result) => {
    if (result.status === "fulfilled") {
      state.quoteMap.set(result.value.symbol, result.value);
    }
  });

  renderTickers();
  els.lastScan.textContent = new Date().toLocaleTimeString();
  setStatus("Active");
}

function percentAway(value, reference) {
  if (!reference) return Number.POSITIVE_INFINITY;
  return Math.abs((value - reference) / reference) * 100;
}

function renderList(target, rows, mode) {
  if (!rows.length) {
    target.innerHTML = `<div class="muted">No symbols in threshold right now.</div>`;
    return;
  }

  target.innerHTML = rows
    .map((row) => {
      const css = mode === "high" ? "high" : "low";
      const label = mode === "high" ? "from high" : "from low";
      return `
        <div class="ticker-row">
          <div>
            <div class="symbol">${row.symbol}</div>
            <div class="muted">Price: $${row.current.toFixed(2)}</div>
          </div>
          <div class="${css}">${row.distancePct.toFixed(2)}% ${label}</div>
        </div>
      `;
    })
    .join("");
}

function renderTickers() {
  const all = [...state.quoteMap.values()].filter((q) => q.current > 0 && q.high > 0 && q.low > 0);

  const nearHigh = all
    .map((q) => ({ ...q, distancePct: percentAway(q.current, q.high) }))
    .filter((q) => q.current <= q.high && q.distancePct <= state.thresholdPct)
    .sort((a, b) => a.distancePct - b.distancePct)
    .slice(0, 12);

  const nearLow = all
    .map((q) => ({ ...q, distancePct: percentAway(q.current, q.low) }))
    .filter((q) => q.current >= q.low && q.distancePct <= state.thresholdPct)
    .sort((a, b) => a.distancePct - b.distancePct)
    .slice(0, 12);

  renderList(els.highTicker, nearHigh, "high");
  renderList(els.lowTicker, nearLow, "low");
}

function disconnectSocket() {
  if (state.ws) {
    try {
      state.ws.close();
    } catch (_) {
      // no-op
    }
  }
  state.ws = null;
}

function connectSocket() {
  disconnectSocket();
  const ws = new WebSocket(`wss://ws.finnhub.io?token=${encodeURIComponent(state.apiKey)}`);
  state.ws = ws;

  ws.addEventListener("open", () => {
    state.symbols.forEach((symbol) => {
      ws.send(JSON.stringify({ type: "subscribe", symbol }));
    });
    setStatus("Streaming + scanning");
  });

  ws.addEventListener("message", (event) => {
    try {
      const payload = JSON.parse(event.data);
      if (payload.type !== "trade" || !Array.isArray(payload.data)) return;

      payload.data.forEach((trade) => {
        const symbol = trade.s;
        const price = trade.p;
        const existing = state.quoteMap.get(symbol);
        if (!existing || typeof price !== "number") return;
        state.quoteMap.set(symbol, { ...existing, current: price });
      });

      renderTickers();
    } catch (_) {
      // Ignore malformed websocket payloads.
    }
  });

  ws.addEventListener("close", () => {
    if (!state.running) return;
    setStatus("Socket disconnected, retrying...");
    setTimeout(() => {
      if (state.running) connectSocket();
    }, 2000);
  });
}

function startScanner() {
  const apiKey = els.apiKey.value.trim();
  const symbols = parseSymbols(els.symbols.value);
  const threshold = Number(els.threshold.value);
  const refreshSeconds = Number(els.refreshSeconds.value);

  if (!apiKey) {
    setStatus("Missing API key. Add it once, then auto-start is enabled.");
    return;
  }

  if (!symbols.length) {
    setStatus("Add at least one symbol.");
    return;
  }

  state.apiKey = apiKey;
  state.symbols = symbols;
  state.thresholdPct = Number.isFinite(threshold) && threshold > 0 ? threshold : 1;
  state.refreshMs = Number.isFinite(refreshSeconds) && refreshSeconds >= 5 ? refreshSeconds * 1000 : 20000;
  state.running = true;
  state.quoteMap.clear();

  els.startBtn.disabled = true;
  els.stopBtn.disabled = false;
  setStatus("Starting scanner...");
  if (isDemoKey(apiKey)) {
    setStatus("Starting in demo mode (limited symbols/rate limits)...");
  }
  saveSettings();

  refreshQuotes().catch((err) => {
    setStatus(`Error: ${err.message}`);
  });

  connectSocket();
  clearInterval(state.quoteTimer);
  state.quoteTimer = setInterval(() => {
    refreshQuotes().catch((err) => {
      setStatus(`Error: ${err.message}`);
    });
  }, state.refreshMs);
}

function stopScanner() {
  state.running = false;
  clearInterval(state.quoteTimer);
  state.quoteTimer = null;
  disconnectSocket();
  els.startBtn.disabled = false;
  els.stopBtn.disabled = true;
  setStatus("Stopped");
}

els.startBtn.addEventListener("click", startScanner);
els.stopBtn.addEventListener("click", stopScanner);
els.apiKey.addEventListener("change", saveSettings);
els.symbols.addEventListener("change", saveSettings);
els.threshold.addEventListener("change", saveSettings);
els.refreshSeconds.addEventListener("change", saveSettings);

applySettings();
updateMarketStatus();
setInterval(updateMarketStatus, 30000);

if (els.apiKey.value.trim()) {
  startScanner();
}
