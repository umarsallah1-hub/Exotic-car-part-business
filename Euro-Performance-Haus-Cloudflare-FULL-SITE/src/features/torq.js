// TORQ chat: floating panel with thread, voice in/out, optional HTTPS AI proxy.
import { $, escapeHtml } from '../core/dom.js';
import { readString, writeString } from '../core/storage.js';
import { answer as localAnswer } from './torq-answers.js';

const PROXY_KEY = 'velox_assistant_proxy_url';

const PANEL_HTML = `
  <button type="button" class="spindle-fab" id="spindle-fab" aria-expanded="false" aria-controls="spindle-panel" aria-label="Open TORQ assistant">
    <span class="spindle-fab-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    </span>
    <span>TORQ</span>
  </button>
  <div class="spindle-panel" id="spindle-panel" role="dialog" aria-modal="true" aria-labelledby="spindle-title" hidden>
    <div class="spindle-head">
      <div>
        <h2 class="spindle-title" id="spindle-title">TORQ</h2>
        <p class="spindle-tag">Parts assistant · optional voice</p>
      </div>
      <button type="button" class="spindle-close" id="spindle-close" aria-label="Close TORQ"><span aria-hidden="true">&times;</span></button>
    </div>
    <div class="spindle-body">
      <div class="spindle-sheet-top">
        <p class="spindle-intro">Ask about fitment or parts — browse the <a href="shop.html">shop</a>. Human quotes: <a href="contact.html">Contact</a>.</p>
        <nav class="spindle-links" aria-label="Quick links">
          <a class="spindle-chip" href="shop.html?make=audi">Audi</a>
          <a class="spindle-chip" href="shop.html?make=bmw">BMW</a>
          <a class="spindle-chip" href="shop.html?make=mercedes">Mercedes</a>
          <a class="spindle-chip" href="shop.html#catalog-filters">All parts</a>
          <a class="spindle-chip" href="contact.html">Contact</a>
        </nav>
      </div>
      <div class="spindle-thread" id="spindle-thread" role="log" aria-relevant="additions" aria-live="polite" tabindex="-1"></div>
      <div class="spindle-composer">
        <div class="spindle-voice-row">
          <label><input type="checkbox" id="spindle-tts" checked> Speak replies</label>
          <button type="button" class="spindle-mic" id="spindle-mic" aria-pressed="false" title="Tap to speak">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="9" y="2" width="6" height="12" rx="3"/>
              <path d="M5 10a7 7 0 0014 0"/>
              <line x1="12" y1="19" x2="12" y2="22"/>
              <line x1="8" y1="22" x2="16" y2="22"/>
            </svg>
            Voice
          </button>
        </div>
        <form class="spindle-form" id="spindle-form" action="#" autocomplete="off">
          <label class="spindle-sr-only" for="spindle-input">Ask TORQ</label>
          <input type="text" id="spindle-input" maxlength="400" placeholder="e.g. Best steering wheel for G80 M3?" enterkeyhint="send">
          <button type="submit" class="btn sm primary" id="spindle-submit">Send</button>
        </form>
        <details class="spindle-proxy">
          <summary>Advanced · live AI proxy URL</summary>
          <p class="spindle-proxy-hint">Optional Cloudflare Worker: <code>POST {"question":"…"}</code> → <code>{"answer":"…"}</code>. Saved in this browser only.</p>
          <input type="url" id="spindle-proxy-url" placeholder="https://your-worker.example/chat" autocomplete="off">
        </details>
      </div>
    </div>
  </div>`;

class Torq {
    constructor() {
        this.root = document.createElement('div');
        this.root.id = 'spindle-root';
        this.root.className = 'spindle-root';
        this.root.setAttribute('aria-label', 'TORQ AI assistant');
        this.root.innerHTML = PANEL_HTML;
        document.body.appendChild(this.root);

        this.fab = $('#spindle-fab');
        this.panel = $('#spindle-panel');
        this.closeBtn = $('#spindle-close');
        this.form = $('#spindle-form');
        this.input = $('#spindle-input');
        this.thread = $('#spindle-thread');
        this.ttsCb = $('#spindle-tts');
        this.micBtn = $('#spindle-mic');
        this.proxyIn = $('#spindle-proxy-url');
        this.submit = $('#spindle-submit');

        if (this.proxyIn) this.proxyIn.value = readString(PROXY_KEY);

        this._wireUI();
        this._wireSpeech();
    }

    // ───── Speech I/O ─────
    _speak(text) {
        if (!this.ttsCb?.checked || !text) return;
        try {
            globalThis.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.rate = 1;
            globalThis.speechSynthesis.speak(u);
        } catch { /* not supported */ }
    }

    _wireSpeech() {
        if (!this.micBtn) return;
        const SR = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
        if (!SR) {
            this.micBtn.disabled = true;
            this.micBtn.title = 'Voice input not supported in this browser';
            return;
        }
        const rec = new SR();
        rec.lang = 'en-US';
        rec.interimResults = false;
        rec.maxAlternatives = 1;

        const stopUI = () => {
            this.micBtn.classList.remove('is-listening');
            this.micBtn.setAttribute('aria-pressed', 'false');
        };

        rec.onresult = (ev) => {
            const t = ev.results?.[0]?.[0]?.transcript || '';
            if (this.input && t) {
                this.input.value = t;
                setTimeout(() => this.run(t), 120);
            }
            stopUI();
        };
        rec.onerror = stopUI;
        rec.onend = stopUI;

        this.micBtn.addEventListener('click', () => {
            try {
                if (this.micBtn.classList.contains('is-listening')) { rec.stop(); return; }
                this.micBtn.classList.add('is-listening');
                this.micBtn.setAttribute('aria-pressed', 'true');
                rec.start();
            } catch { stopUI(); }
        });
    }

    // ───── Thread rendering ─────
    _scrollEnd() { if (this.thread) this.thread.scrollTop = this.thread.scrollHeight; }
    _removeTyping() { document.getElementById('spindle-typing')?.remove(); }

    _appendUser(text) {
        this.thread?.insertAdjacentHTML('beforeend', `
      <div class="spindle-msg spindle-msg--user">
        <span class="spindle-msg-label">You</span>
        <div class="spindle-msg-body">${escapeHtml(text)}</div>
      </div>`);
        this._scrollEnd();
    }

    _appendAssistant(text, doSpeak = true) {
        this._removeTyping();
        this.thread?.insertAdjacentHTML('beforeend', `
      <div class="spindle-msg spindle-msg--assistant">
        <span class="spindle-msg-label">TORQ</span>
        <div class="spindle-msg-body">${escapeHtml(text)}</div>
      </div>`);
        this._scrollEnd();
        if (doSpeak) this._speak(text);
    }

    _showTyping() {
        this._removeTyping();
        this.thread?.insertAdjacentHTML('beforeend', `
      <div class="spindle-msg spindle-msg--typing" id="spindle-typing" aria-busy="true">
        <span class="spindle-msg-label">TORQ</span>
        <div class="spindle-typing-dots" aria-hidden="true"><span></span><span></span><span></span></div>
      </div>`);
        this._scrollEnd();
    }

    // ───── Open/close ─────
    open() {
        this.root.classList.add('is-open');
        this.panel.hidden = false;
        this.fab.setAttribute('aria-expanded', 'true');
        this.fab.setAttribute('aria-label', 'Close TORQ');
        setTimeout(() => { this.input?.focus(); this._scrollEnd(); }, 50);
    }

    close() {
        this.root.classList.remove('is-open');
        this.panel.hidden = true;
        this.fab.setAttribute('aria-expanded', 'false');
        this.fab.setAttribute('aria-label', 'Open TORQ');
        try { globalThis.speechSynthesis.cancel(); } catch { /* ignore */ }
        this.fab?.focus();
    }

    toggle() {
        if (this.root.classList.contains('is-open')) this.close();
        else this.open();
    }

    _wireUI() {
        this.fab?.addEventListener('click', (e) => { e.stopPropagation(); this.toggle(); });
        this.closeBtn?.addEventListener('click', () => this.close());

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.root.classList.contains('is-open')) this.close();
        });

        this.proxyIn?.addEventListener('change', () => writeString(PROXY_KEY, this.proxyIn.value.trim()));

        this.form?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.run(this.input?.value || '');
        });
    }

    // ───── Question pipeline ─────
    async _askProxy(url, question) {
        const r = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ question }),
        });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const data = await r.json();
        const ans = data?.answer || data?.reply || data?.text || data?.message;
        if (!ans) throw new Error('Empty answer');
        return String(ans);
    }

    async run(raw) {
        const question = (raw || '').trim();
        if (!question) return;

        this._appendUser(question);
        if (this.input) this.input.value = '';

        const proxy = this.proxyIn?.value.trim();
        if (proxy && /^https:\/\//i.test(proxy)) {
            if (this.submit) this.submit.disabled = true;
            this._showTyping();
            try {
                const ans = await this._askProxy(proxy, question);
                this._appendAssistant(ans);
            } catch {
                this._appendAssistant(`${localAnswer(question)} (Live proxy unavailable — answered locally.)`);
            } finally {
                if (this.submit) this.submit.disabled = false;
            }
            return;
        }

        this._appendAssistant(localAnswer(question));
    }
}

let instance = null;
export function init() {
    if (instance || document.getElementById('spindle-root')) return;
    instance = new Torq();
}