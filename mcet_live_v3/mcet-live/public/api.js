// ================================================================
//  MCET Hub — Frontend Client  v3.0  (api.js)
//  ● MD5 password hashing (blueimp-md5)
//  ● Live real-time updates via Server-Sent Events (SSE)
//  ● Unified OTP modal for 2FA
//  ● Theme engine (persists across pages)
//  ● apiFetch wrapper with offline fallback
//
//  Include FIRST in every HTML page (before data.js):
//    <script src="https://cdnjs.cloudflare.com/ajax/libs/blueimp-md5/2.19.0/js/md5.min.js"></script>
//    <script src="api.js"></script>
//    <script src="data.js"></script>
// ================================================================

// ── Server URL ───────────────────────────────────────────────
window.API_BASE = window.API_BASE || (
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? `http://${window.location.hostname}:3000/api`
    : window.location.origin + '/api'
);

// ── MD5 helper ───────────────────────────────────────────────
window.hashPw = p => (typeof md5 !== 'undefined' ? md5(p) : p);

// ── Generic fetch with offline fallback ─────────────────────
window.apiFetch = async function(method, path, body) {
  try {
    const opts = { method, headers: { 'Content-Type': 'application/json' } };
    if (body) opts.body = JSON.stringify(body);
    const res  = await fetch(window.API_BASE + path, opts);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch(e) {
    return { success: false, error: e.message, _offline: true };
  }
};
window.apiGet    = p       => window.apiFetch('GET',    p);
window.apiPost   = (p, b)  => window.apiFetch('POST',   p, b);
window.apiPut    = (p, b)  => window.apiFetch('PUT',    p, b);
window.apiPatch  = (p, b)  => window.apiFetch('PATCH',  p, b);
window.apiDelete = (p, b)  => window.apiFetch('DELETE', p, b);

// ── Session helpers ──────────────────────────────────────────
window.getSession = () => ({
  id  : localStorage.getItem('userId')   || '',
  name: localStorage.getItem('userName') || '',
  role: localStorage.getItem('userRole') || ''
});
window.setSession = user => {
  localStorage.setItem('userId',   user.id);
  localStorage.setItem('userName', user.name);
  localStorage.setItem('userRole', user.role);
  localStorage.setItem('liveUser_' + user.id, JSON.stringify(user));
};
window.clearSession = () =>
  ['userId','userName','userRole'].forEach(k => localStorage.removeItem(k));

// ── findUserLive: DB cache > extra users > data.js ───────────
window.findUserLive = id => {
  if (!id) return null;
  const cached = JSON.parse(localStorage.getItem('liveUser_' + id) || 'null');
  const base   = typeof MCET_DATA !== 'undefined' ? MCET_DATA.users.find(u => u.id === id) : null;
  const extra  = JSON.parse(localStorage.getItem('mcet_extra_users') || '[]').find(u => u.id === id);
  return Object.assign({}, base || {}, extra || {}, cached || {});
};

// ================================================================
//  THEME ENGINE — applies to :root.dark AND body.dark-mode
//  Works on login.html, student.html, admin.html, staff.html
// ================================================================
window.MCET_Theme = {
  apply(isDark) {
    document.documentElement.classList.toggle('dark',      isDark);
    document.body.classList.toggle('dark-mode',            isDark);
    localStorage.setItem('mcet_theme', isDark ? 'dark' : 'light');
    const sun   = document.getElementById('themeIconSun');
    const moon  = document.getElementById('themeIconMoon');
    const label = document.getElementById('themeLabel');
    if (sun)   sun.style.display   = isDark ? 'none' : '';
    if (moon)  moon.style.display  = isDark ? ''     : 'none';
    if (label) label.textContent   = isDark ? 'Light' : 'Dark';
  },
  load() { this.apply(localStorage.getItem('mcet_theme') === 'dark'); },
  toggle() { this.apply(!document.documentElement.classList.contains('dark')); }
};
window.toggleTheme = () => window.MCET_Theme.toggle();

// Apply theme immediately (before paint)
window.MCET_Theme.load();
document.addEventListener('DOMContentLoaded', () => window.MCET_Theme.load());

// ================================================================
//  OTP MODAL — reusable 2FA dialog
// ================================================================
window.OTPModal = {
  _resolve: null, _userId: '', _purpose: '',

  show(title = 'Verify Identity', subtitle = 'Enter the OTP sent to your registered college email.') {
    document.getElementById('__otpOverlay')?.remove();
    const overlay = document.createElement('div');
    overlay.id = '__otpOverlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:9900;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)';
    overlay.innerHTML = `
      <div style="background:var(--panel,#fff);border:1px solid rgba(249,115,22,.3);border-radius:22px;
                  padding:32px;width:370px;max-width:94vw;text-align:center;
                  box-shadow:0 40px 80px rgba(0,0,0,.7);animation:fadeUp .3s ease">
        <div style="font-size:32px;margin-bottom:10px">🔐</div>
        <h3 style="font-size:17px;font-weight:800;margin-bottom:7px;color:var(--text,#111)">${title}</h3>
        <p style="font-size:12.5px;color:var(--muted,#64748b);margin-bottom:16px;line-height:1.6">${subtitle}</p>
        <div id="__otpContact" style="font-size:11.5px;color:var(--muted,#888);margin-bottom:10px;min-height:18px"></div>
        <input id="__otpInput" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code"
          style="width:100%;padding:14px;text-align:center;letter-spacing:8px;font-size:24px;font-weight:800;
                 border:2px solid rgba(249,115,22,.35);border-radius:13px;outline:none;
                 background:var(--card,#f8f9fc);color:var(--text,#111);font-family:monospace;transition:.2s"
          placeholder="● ● ● ● ● ●"
          onfocus="this.style.borderColor='#f97316'"
          onblur="this.style.borderColor='rgba(249,115,22,.35)'"
          onkeydown="if(event.key==='Enter')window.OTPModal._submit()"/>
        <div id="__otpDemo"  style="margin:10px 0 0;font-size:11.5px;min-height:24px"></div>
        <div id="__otpErr"   style="color:#ef4444;font-size:12px;margin-top:5px;min-height:18px"></div>
        <div style="display:flex;gap:9px;margin-top:18px">
          <button onclick="window.OTPModal._submit()"
            style="flex:1;padding:13px;border-radius:12px;border:none;
                   background:linear-gradient(135deg,#f97316,#ea6010);color:#fff;
                   font-weight:800;font-size:14px;cursor:pointer;font-family:inherit">
            ✓ Verify
          </button>
          <button onclick="window.OTPModal._cancel()"
            style="padding:13px 18px;border-radius:12px;border:1px solid var(--border,#e2e8f0);
                   background:transparent;color:var(--muted,#64748b);font-size:13px;cursor:pointer;font-family:inherit">
            Cancel
          </button>
        </div>
        <button onclick="window.OTPModal._resend()"
          style="margin-top:11px;background:none;border:none;color:var(--accent,#f97316);font-size:12px;cursor:pointer;text-decoration:underline;font-family:inherit">
          Resend OTP
        </button>
      </div>`;
    document.body.appendChild(overlay);
    setTimeout(() => document.getElementById('__otpInput')?.focus(), 100);
    return new Promise(resolve => { this._resolve = resolve; });
  },

  setContext(userId, purpose) { this._userId = userId; this._purpose = purpose; },
  setContact(c) { const el = document.getElementById('__otpContact'); if (el) el.textContent = c ? `OTP sent to: ${c}` : ''; },
  showDemoOTP(otp) {
    const el = document.getElementById('__otpDemo');
    if (el && otp) el.innerHTML = `<span style="background:rgba(249,115,22,.12);border:1px solid rgba(249,115,22,.25);padding:4px 12px;border-radius:8px;color:#f97316">🔧 Demo OTP: <strong style="letter-spacing:3px">${otp}</strong></span>`;
  },
  _setErr(m) { const el = document.getElementById('__otpErr'); if (el) el.textContent = m || ''; },

  async _submit() {
    const otp = (document.getElementById('__otpInput')?.value || '').trim();
    if (otp.length !== 6) { this._setErr('Enter the 6-digit OTP.'); return; }
    this._setErr('');
    const r = await window.apiPost('/otp/verify', { user_id: this._userId, otp, purpose: this._purpose });
    if (r.success) {
      this.close();
      if (this._resolve) this._resolve({ success: true, otp });
    } else {
      this._setErr(r.error || 'Invalid OTP. Try again.');
    }
  },
  _cancel() { this.close(); if (this._resolve) this._resolve({ success: false, cancelled: true }); },
  async _resend() {
    document.getElementById('__otpDemo').innerHTML = '';
    const r = await window.apiPost('/otp/send', { user_id: this._userId, purpose: this._purpose });
    if (r.success) {
      this.setContact(r.contact);
      if (r.demo_otp) this.showDemoOTP(r.demo_otp);
      this._setErr('OTP resent ✓'); setTimeout(() => this._setErr(''), 2000);
    }
  },
  close() { document.getElementById('__otpOverlay')?.remove(); }
};

// One-liner OTP flow: const result = await window.requireOTP(userId, 'change_password', 'Title')
window.requireOTP = async (userId, purpose, title, subtitle) => {
  const sendResult = await window.apiPost('/otp/send', { user_id: userId, purpose });
  window.OTPModal.setContext(userId, purpose);
  const p = window.OTPModal.show(title, subtitle);
  if (sendResult.success) {
    window.OTPModal.setContact(sendResult.contact);
    if (sendResult.demo_otp) window.OTPModal.showDemoOTP(sendResult.demo_otp);
  }
  return await p;
};

// ================================================================
//  LIVE DB — Server-Sent Events subscriber
//  Connects once on page load. Server pushes every DB change.
// ================================================================
window.LiveDB = {
  _es       : null,
  _handlers : {},     // event → array of callbacks
  _status   : 'disconnected',
  _retryMs  : 2000,

  // Register a handler: LiveDB.on('user_updated', data => { ... })
  on(event, fn) {
    if (!this._handlers[event]) this._handlers[event] = [];
    this._handlers[event].push(fn);
    return this; // chainable
  },

  // Remove a handler
  off(event, fn) {
    if (this._handlers[event])
      this._handlers[event] = this._handlers[event].filter(f => f !== fn);
  },

  _fire(event, data) {
    (this._handlers[event] || []).forEach(fn => { try { fn(data); } catch(e) { console.error('LiveDB handler error:', e); } });
    (this._handlers['*'] || []).forEach(fn => { try { fn(event, data); } catch(e) {} }); // wildcard
  },

  connect() {
    if (this._es) return;
    const url = window.API_BASE.replace('/api', '') + '/api/events';
    this._es = new EventSource(url);
    this._status = 'connecting';

    // Update indicator
    this._updateIndicator('connecting');

    this._es.addEventListener('connected', () => {
      this._status = 'connected';
      this._retryMs = 2000;
      this._updateIndicator('connected');
      console.log('%c[LiveDB] ✓ Connected — real-time updates active', 'color:#22c55e;font-weight:700');
    });

    // Forward all named events to handlers
    const EVENTS = ['user_added','user_updated','user_deleted','marks_updated',
                    'attendance_updated','announcement_added','announcement_deleted',
                    'od_request_added','od_request_updated'];
    EVENTS.forEach(ev => {
      this._es.addEventListener(ev, e => {
        let data;
        try { data = JSON.parse(e.data); } catch(_) { return; }
        console.log(`%c[LiveDB ← ${ev}]`, 'color:#f97316;font-weight:600', data);
        this._fire(ev, data);
      });
    });

    this._es.onerror = () => {
      this._status = 'reconnecting';
      this._updateIndicator('reconnecting');
      this._es?.close();
      this._es = null;
      setTimeout(() => this.connect(), this._retryMs);
      this._retryMs = Math.min(this._retryMs * 1.5, 30_000);
    };
  },

  _updateIndicator(status) {
    const el = document.getElementById('__liveIndicator');
    if (!el) return;
    const styles = {
      connected    : { bg:'rgba(34,197,94,.12)',  border:'rgba(34,197,94,.3)',  dot:'#22c55e', label:'Live' },
      connecting   : { bg:'rgba(249,115,22,.12)', border:'rgba(249,115,22,.3)', dot:'#f97316', label:'Connecting…' },
      reconnecting : { bg:'rgba(239,68,68,.10)',  border:'rgba(239,68,68,.25)', dot:'#ef4444', label:'Reconnecting…' },
      disconnected : { bg:'rgba(100,116,139,.1)', border:'rgba(100,116,139,.2)',dot:'#64748b', label:'Offline' },
    };
    const s = styles[status] || styles.disconnected;
    el.style.cssText = `display:inline-flex;align-items:center;gap:5px;padding:4px 10px;
      border-radius:20px;font-size:11px;font-weight:700;
      background:${s.bg};border:1px solid ${s.border};color:${s.dot}`;
    el.innerHTML = `<span style="width:7px;height:7px;border-radius:50%;background:${s.dot};
      ${status==='connecting'||status==='reconnecting'?'animation:pulse-dot 1s ease-in-out infinite':''}"></span>${s.label}`;
  }
};

// Inject pulse animation once
const _style = document.createElement('style');
_style.textContent = `
  @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:.35} }
  @keyframes fadeUp    { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
  :root.dark,body.dark-mode{
    --bg:#07090f;--panel:#0d1117;--card:#131923;--card2:#171f2e;
    --border:rgba(255,255,255,.07);--text:#f1f5f9;--muted:#64748b;--sub:#94a3b8
  }
`;
document.head.appendChild(_style);

// Auto-connect when page loads
document.addEventListener('DOMContentLoaded', () => {
  window.LiveDB.connect();
});

console.log('%c[MCET api.js v3] ✓ Theme · MD5 · OTP Modal · LiveDB SSE ready', 'color:#f97316;font-weight:700');
