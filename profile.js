/* Lift Log · Profile (profile.js)
 * Load LAST, after sync.js and the main inline script:  <script src="profile.js"></script>
 * Self-contained: injects its own styles. Does not modify sync.js.
 *  - Accessible Profile trigger in the header (re-attached after every render).
 *  - Profile dialog: account & sync (the existing #account / LiftSync root is moved inside),
 *    device customization, accessibility.
 *  - Launch prompt: first launch offers Create account / Sign in / Continue on this device.
 *    Users who signed in before are asked to sign in again at launch (sign-in does not survive
 *    a reload); users who chose local are not asked again.
 *  - Preferences persist per device in localStorage and sync live to the ?overlay window.
 */
(() => {
  'use strict';
  const doc = document, body = doc.body, root = doc.documentElement;
  const OVERLAY = new URLSearchParams(location.search).has('overlay');
  const PREFS_KEY = 'liftlog-prefs';
  const ONBOARD_KEY = 'liftlog-onboarded'; // '' (never asked) | 'local' | 'account'

  // id, label, colour (null = keep the per-tab phase colours from orbit.css)
  const ACCENTS = [
    ['phase', 'Phase', null],
    ['aurora', 'Aurora', '#6ee7b7'],
    ['comet', 'Comet', '#61edff'],
    ['nebula', 'Nebula', '#b69cff'],
    ['solar', 'Solar', '#ffcf6e'],
    ['nova', 'Nova', '#ff928b']
  ];

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode: settings last for this visit */ } }
  };

  function readPrefs() {
    let p = {};
    try { p = JSON.parse(store.get(PREFS_KEY) || '{}') || {}; } catch (e) { p = {}; }
    const pick = (v, ok, d) => (ok.includes(v) ? v : d);
    return {
      accent: pick(p.accent, ACCENTS.map(a => a[0]), 'phase'),
      stars: p.stars !== false,
      text: pick(p.text, ['md', 'lg', 'xl'], 'md'),
      motion: pick(p.motion, ['system', 'reduce'], 'system'),
      contrast: p.contrast === true,
      big: p.big === true,
      callsign: typeof p.callsign === 'string' ? p.callsign.slice(0, 24) : ''
    };
  }
  let prefs = readPrefs();
  const savePrefs = () => store.set(PREFS_KEY, JSON.stringify(prefs));

  // The app asks matchMedia('(prefers-reduced-motion: reduce)') before animating.
  // When the user chooses "Reduce motion" here, answer that query as if the OS asked for it.
  if (typeof window.matchMedia === 'function') {
    const nativeMM = window.matchMedia.bind(window);
    window.matchMedia = function (query) {
      const q = String(query);
      if (prefs.motion !== 'reduce' || !/prefers-reduced-motion/i.test(q)) return nativeMM(query);
      const noop = () => {};
      return {
        media: q, matches: /reduce/i.test(q) && !/no-preference/i.test(q), onchange: null,
        addListener: noop, removeListener: noop, addEventListener: noop, removeEventListener: noop,
        dispatchEvent: () => false
      };
    };
  }

  /* ---------- styles ---------- */
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(',');
  const accentCSS = ACCENTS.filter(a => a[2])
    .map(([id, , hex]) => `html body[data-llp-accent="${id}"]{--ph:${hex};--ph-rgb:${rgb(hex)}}`).join('\n');

  const CSS = `
:focus-visible{outline:2px solid var(--ph);outline-offset:2px}
.llp-vh{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0;padding:0;margin:-1px}

/* header trigger */
.llp-trigger{flex:none;position:relative;display:inline-grid;place-items:center;width:44px;height:44px;margin-left:2px;padding:0;border-radius:50%;
  border:1px solid rgba(var(--ph-rgb),.55);color:var(--ph);cursor:pointer;
  background:radial-gradient(circle at 30% 25%,rgba(var(--ph-rgb),.30),rgba(var(--ph-rgb),.04) 65%),#0c1324;
  font:800 17px/1 -apple-system,BlinkMacSystemFont,system-ui,sans-serif;letter-spacing:0}
.llp-trigger:hover{box-shadow:0 0 18px rgba(var(--ph-rgb),.35)}
header .llp-trigger svg{width:22px;height:22px;color:inherit}
.llp-trigger[data-initial] svg,.llp-trigger:not([data-initial]) b{display:none}
.llp-trigger[data-state=in]::after{content:"";position:absolute;right:0;bottom:0;width:12px;height:12px;border-radius:50%;background:var(--ok,#4ade80);border:2px solid var(--bg)}

/* dialog shell */
html.llp-lock{overflow:hidden}
.llp-dialog{width:min(560px,calc(100% - 32px));max-width:100%;max-height:88vh;max-height:min(88dvh,860px);padding:0;color:var(--fg);
  border:1px solid rgba(var(--ph-rgb),.35);border-radius:22px;overflow:hidden;
  background:radial-gradient(ellipse at 100% 0,#43398566,transparent 55%),radial-gradient(ellipse at 0 100%,rgba(var(--ph-rgb),.10),transparent 50%),#0c1324;
  box-shadow:0 30px 80px #000a,inset 0 0 0 1px #ffffff08}
.llp-dialog[open]{display:flex;flex-direction:column}
.llp-dialog::backdrop{background:rgba(3,6,14,.74);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
@media(max-width:599px){.llp-dialog{width:100%;margin:auto 0 0;max-height:92vh;max-height:92dvh;border-radius:22px 22px 0 0;border-bottom:0}}
.llp-head{flex:none;display:flex;align-items:center;gap:16px;padding:20px 20px 16px;border-bottom:1px solid var(--line)}
.llp-id{flex:1;min-width:0}
.llp-id h2{margin:0;font-size:19px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.llp-id h2:focus{outline:none}
.llp-chip{display:inline-flex;align-items:center;gap:7px;margin:6px 0 0;padding:3px 10px;border-radius:99px;font-size:12px;color:var(--mut);background:#0a101d;border:1px solid var(--line);overflow-wrap:anywhere}
.llp-chip::before{content:"";flex:none;width:7px;height:7px;border-radius:50%;background:var(--mut)}
.llp-dialog[data-llp-auth=in] .llp-chip{color:var(--fg)}
.llp-dialog[data-llp-auth=in] .llp-chip::before{background:var(--ok,#4ade80)}
.llp-close{flex:none;display:grid;place-items:center;width:44px;height:44px;padding:0;border-radius:50%}
.llp-close svg{width:18px;height:18px}
.llp-scroll{flex:1 1 auto;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.llp-sec{display:flex;flex-direction:column;gap:14px;padding:18px 20px;border-bottom:1px solid #ffffff0d}
.llp-sec p{margin:0}
.llp-foot{flex:none;display:flex;flex-direction:column;gap:10px;padding:14px 20px calc(16px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}
.llp-foot .sn-btn{width:100%}
.llp-foot p{margin:0;text-align:center}
.llp-note{padding:16px 20px 20px;margin:0;text-align:center}

/* orb */
.llp-orb{flex:none;position:relative;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;color:var(--ph);
  background:radial-gradient(circle at 32% 28%,rgba(var(--ph-rgb),.35),rgba(var(--ph-rgb),.05) 62%),#0a1020;
  box-shadow:0 0 0 1px rgba(var(--ph-rgb),.5),0 0 28px rgba(var(--ph-rgb),.22)}
.llp-orb::after{content:"";position:absolute;inset:-7px;border-radius:50%;border:1px dashed rgba(var(--ph-rgb),.4)}
.llp-orb svg{width:32px;height:32px}
.llp-orb b{font-size:24px;font-weight:800}
.llp-orb[data-initial] svg,.llp-orb:not([data-initial]) b{display:none}

/* welcome view */
.llp-dialog[data-llp-view=welcome] .llp-head{flex-direction:column;text-align:center;padding-top:34px;border-bottom:0}
.llp-dialog[data-llp-view=welcome] .llp-orb{width:92px;height:92px;margin-bottom:6px}
.llp-dialog[data-llp-view=welcome] .llp-orb::after{inset:-12px}
.llp-dialog[data-llp-view=welcome] .llp-orb svg{display:block;width:52px;height:52px}
.llp-dialog[data-llp-view=welcome] .llp-orb b,
.llp-dialog[data-llp-view=welcome] .llp-chip,
.llp-dialog[data-llp-view=welcome] .llp-close,
.llp-dialog[data-llp-view=welcome] .llp-only-profile,
.llp-dialog[data-llp-view=profile] .llp-only-welcome{display:none}
.llp-hero{padding:0 24px 6px;text-align:center}
.llp-hero p{margin:0 auto;max-width:42ch;color:var(--mut);font-size:15px;line-height:1.5}
.llp-kicker{display:block;margin-bottom:8px;color:var(--ph);font-size:11px;font-weight:800;letter-spacing:.2em}

/* segmented radios */
.llp-group{border:0;margin:0;padding:0;min-width:0}
.llp-legend{padding:0;margin:0 0 8px;font-size:14px;font-weight:700;color:var(--fg)}
.llp-seg{display:flex;gap:4px;padding:4px;border:1px solid var(--line);border-radius:12px;background:#0a101d}
.llp-seg label{flex:1;position:relative;min-width:0}
.llp-seg input,.llp-swatch input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.llp-seg span{display:grid;place-items:center;min-height:42px;padding:6px 8px;border-radius:9px;color:var(--mut);font-size:13px;font-weight:700;text-align:center}
.llp-seg input:checked+span{background:rgba(var(--ph-rgb),.16);color:var(--ph);box-shadow:inset 0 0 0 1px rgba(var(--ph-rgb),.6)}
.llp-seg input:focus-visible+span{outline:2px solid var(--ph);outline-offset:2px}
.llp-seg .llp-aa{display:block;font-size:var(--aa);line-height:1;margin-bottom:2px}

/* swatches */
.llp-swatches{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:8px}
.llp-swatch{position:relative;display:flex;flex-direction:column;align-items:center;gap:7px;padding:12px 4px 10px;border-radius:14px;background:#0a101d;font-size:12px;font-weight:700;color:var(--mut)}
.llp-swatch i{width:30px;height:30px;border-radius:50%;background:var(--sw);box-shadow:0 0 16px var(--glow,transparent),inset 0 0 0 1px #ffffff26}
.llp-swatch em{position:absolute;inset:0;border-radius:14px;border:1px solid var(--line);pointer-events:none}
.llp-swatch input:checked~em{border:2px solid var(--ring)}
.llp-swatch input:checked~span{color:var(--fg)}
.llp-swatch input:focus-visible~em{outline:2px solid var(--ph);outline-offset:2px}

/* switch rows */
.llp-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:52px;cursor:pointer;font-weight:700;font-size:14px}
.llp-row small{display:block;margin-top:2px;color:var(--mut);font-size:12.5px;font-weight:400;line-height:1.4}
.llp-switch{-webkit-appearance:none;appearance:none;flex:none;position:relative;width:52px;height:32px;margin:0;border-radius:99px;background:#1a2540;border:1px solid var(--line);cursor:pointer}
.llp-switch::before{content:"";position:absolute;top:4px;left:4px;width:22px;height:22px;border-radius:50%;background:#c9d4e8;transition:transform .2s}
.llp-switch:checked{background:var(--ph);border-color:var(--ph)}
.llp-switch:checked::before{transform:translateX(20px);background:#07101d}

/* fields and the moved #account (LiftSync root) */
.llp-field{display:grid;gap:6px;font-size:13px;font-weight:700;color:var(--mut)}
.llp-field input{width:100%;min-height:46px}
.llp-account{margin:0;padding:0;border:0;background:none;box-shadow:none}
.llp-account>summary{display:none}
.llp-account fieldset{display:block!important;margin:0;padding:0;border:0;min-width:0}
.llp-account fieldset:disabled{opacity:.6}
.llp-account [hidden]{display:none!important}
.llp-account #login,.llp-account #profile{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.llp-account .llp-field,.llp-account button[value=signup],.llp-account button[value=signin],.llp-account button[value=out]{grid-column:1/-1}
.llp-account .sn-btn{min-height:46px}
.llp-account button[value=out]{background:transparent;border-color:rgba(248,113,113,.5);color:#fca5a5}
.llp-account output{display:block;margin-top:12px;padding:10px 12px;border-radius:10px;background:#0a101d;border:1px solid var(--line);color:var(--mut);font-size:13px;line-height:1.45}
.llp-dialog[data-llp-mode=signup] .llp-account button[value=signin],
.llp-dialog[data-llp-mode=signin] .llp-account button[value=signup],
.llp-dialog[data-llp-auth=in] .llp-mode,
.llp-dialog[data-llp-cloud=off] .llp-mode,
.llp-dialog[data-llp-cloud=off] .llp-account fieldset,
.llp-dialog[data-llp-cloud=off] .llp-launch{display:none!important}

/* motion */
@media(prefers-reduced-motion:no-preference){
  .llp-dialog[open]{animation:llp-in .28s cubic-bezier(.2,.8,.2,1)}
  .llp-dialog[open]::backdrop{animation:llp-fade .28s ease-out}
  .llp-orb::after{animation:llp-spin 28s linear infinite}
  .llp-trigger{transition:box-shadow .2s}
}
@keyframes llp-in{from{opacity:0;transform:translateY(16px) scale(.985)}}
@keyframes llp-fade{from{opacity:0}}
@keyframes llp-spin{to{transform:rotate(360deg)}}

/* ---- device preferences ---- */
${accentCSS}
body[data-llp-stars=off]{background:var(--bg)}
body.llp-reduce *,body.llp-reduce *::before,body.llp-reduce *::after,body.llp-reduce .llp-dialog::backdrop{animation:none!important;transition:none!important;scroll-behavior:auto!important}
body.llp-hc{--fg:#ffffff;--mut:#dde6f5;--line:#7a8db3}
body.llp-hc .sn-panel,body.llp-hc .sn-card{background:#0d1528;border-color:#7a8db3}
body.llp-hc .sn-input,body.llp-hc .sn-select{background:#060a14;border-color:#9aaccf}
body.llp-hc .sn-btn{border-color:#9aaccf}
body.llp-hc .sn-tab{color:#e8eefa;border-color:#7a8db3}
body.llp-hc .ll-pred span{color:#fff}
body.llp-hc ::placeholder{color:#b9c6dc;opacity:1}
body.llp-hc :focus-visible{outline-width:3px}
body[data-llp-text=lg] :is(#app,#timer,.llp-dialog>*){zoom:1.12}
body[data-llp-text=xl] :is(#app,#timer,.llp-dialog>*){zoom:1.25}
body[data-llp-text=xl]{padding-bottom:calc(100px + env(safe-area-inset-bottom))}
@supports not (zoom:1){body[data-llp-text=lg]{font-size:17px}body[data-llp-text=xl]{font-size:19px}}
body.llp-big .sn-btn{min-height:48px}
body.llp-big .sn-btn.xs{min-height:44px;min-width:44px;padding:8px 12px;font-size:13px}
body.llp-big .sn-tab{min-height:50px}
body.llp-big .sn-input,body.llp-big .sn-select{min-height:46px}
body.llp-big #results button{min-height:48px}
body.llp-big .ll-set{grid-template-columns:24px 1fr 1fr 44px}
`;

  const style = doc.createElement('style');
  style.id = 'llp-styles';
  style.textContent = CSS;
  doc.head.appendChild(style);

  function apply() {
    const d = body.dataset;
    d.llpAccent = prefs.accent;
    d.llpStars = prefs.stars ? 'on' : 'off';
    d.llpText = prefs.text;
    body.classList.toggle('llp-reduce', prefs.motion === 'reduce');
    body.classList.toggle('llp-hc', prefs.contrast);
    body.classList.toggle('llp-big', prefs.big);
    if (typeof paintIdentity === 'function') paintIdentity();
  }
  let paintIdentity = null;
  apply();

  window.addEventListener('storage', e => {
    if (e.key !== PREFS_KEY) return;
    prefs = readPrefs();
    apply();
    if (typeof syncControls === 'function') syncControls();
  });
  let syncControls = null;

  // The overlay window only follows preferences; no profile UI there.
  if (OVERLAY) return;

  /* ---------- markup ---------- */
  const LOGO_SVG = '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 2 36 30 20 23 4 30Z M20 2v21"/><ellipse cx="20" cy="22" rx="20" ry="6" transform="rotate(-28 20 22)"/></svg>';
  const USER_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c1.4-3.6 4.1-5.3 7.2-5.3s5.8 1.7 7.2 5.3"/></svg>';
  const CLOSE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  const swatches = ACCENTS.map(([id, label, hex]) => {
    const sw = hex || 'conic-gradient(#6ee7b7 0 33%,#9cbcff 0 66%,#ff928b 0)';
    const ring = hex || 'var(--ph)';
    const glow = hex ? hex + '55' : 'transparent';
    return `<label class="llp-swatch" style="--sw:${sw};--ring:${ring};--glow:${glow}"><input type="radio" name="llp-accent" value="${id}"><i aria-hidden="true"></i><span>${label}</span><em aria-hidden="true"></em></label>`;
  }).join('');

  const seg = (name, legend, opts) => `<fieldset class="llp-group"><legend class="llp-legend">${legend}</legend><div class="llp-seg">${
    opts.map(([v, html]) => `<label><input type="radio" name="${name}" value="${v}"><span>${html}</span></label>`).join('')}</div></fieldset>`;

  const sw = (name, title, hint) => `<label class="llp-row"><span>${title}<small>${hint}</small></span><input class="llp-switch" type="checkbox" role="switch" name="${name}"></label>`;

  const dlg = doc.createElement('dialog');
  dlg.className = 'llp-dialog';
  dlg.setAttribute('aria-labelledby', 'llp-title');
  dlg.innerHTML = `
<div class="llp-head">
  <div class="llp-orb" aria-hidden="true"><b></b>${LOGO_SVG}</div>
  <div class="llp-id"><h2 id="llp-title" tabindex="-1">Profile</h2><p class="llp-chip" id="llp-status"></p></div>
  <button type="button" class="sn-btn llp-close" aria-label="Close profile">${CLOSE_SVG}</button>
</div>
<div class="llp-scroll">
  <div class="llp-hero llp-only-welcome"><span class="llp-kicker" id="llp-kicker"></span><p id="llp-hero-copy"></p></div>
  <section class="llp-sec" aria-labelledby="llp-acct-h">
    <div class="sn-title" id="llp-acct-h">ACCOUNT &amp; SYNC</div>
    <fieldset class="llp-group llp-mode"><legend class="llp-vh">Account action</legend><div class="llp-seg">
      <label><input type="radio" name="llp-mode" value="signup"><span>Create account</span></label>
      <label><input type="radio" name="llp-mode" value="signin"><span>Sign in</span></label>
    </div></fieldset>
    <p class="sn-hint" id="llp-acct-hint"></p>
    <div id="llp-acct-slot"></div>
    <div class="llp-only-profile llp-launch">${sw('llp-launch', 'Ask me to sign in at launch', 'Sign-in ends when the app reloads. Turn this on to get the sign-in prompt each time you open Lift Log.')}</div>
  </section>
  <section class="llp-sec llp-only-profile" aria-labelledby="llp-custom-h">
    <div class="sn-title" id="llp-custom-h">CUSTOMIZE</div>
    <label class="llp-field">Callsign<input class="sn-input" name="llp-callsign" maxlength="24" autocomplete="nickname" placeholder="e.g. Atlas"></label>
    <p class="sn-hint" style="margin-top:-8px">Shown on your profile badge. Stays on this device.</p>
    <fieldset class="llp-group"><legend class="llp-legend">Accent</legend><div class="llp-swatches">${swatches}</div></fieldset>
    <p class="sn-hint" style="margin-top:-8px">Phase shifts colour by tab: mint for Log, blue for Progress, coral for History.</p>
    ${sw('llp-stars', 'Starfield backdrop', 'Turn off for a plain dark background.')}
  </section>
  <section class="llp-sec llp-only-profile" aria-labelledby="llp-a11y-h">
    <div class="sn-title" id="llp-a11y-h">ACCESSIBILITY</div>
    ${seg('llp-text', 'Text size', [['md', '<b class="llp-aa" style="--aa:14px">Aa</b>Standard'], ['lg', '<b class="llp-aa" style="--aa:17px">Aa</b>Large'], ['xl', '<b class="llp-aa" style="--aa:20px">Aa</b>Larger']])}
    ${seg('llp-motion', 'Motion', [['system', 'Match system'], ['reduce', 'Reduce motion']])}
    <p class="sn-hint" style="margin-top:-6px">Reduce turns off tab transitions, chart animation and the orbit ring.</p>
    ${sw('llp-contrast', 'High contrast', 'Brighter text and stronger borders.')}
    ${sw('llp-big', 'Larger buttons', 'At least 44 px tap targets on set rows and the rest timer.')}
  </section>
  <p class="sn-hint llp-note llp-only-profile">Customization and accessibility settings are saved on this device.</p>
</div>
<div class="llp-foot llp-only-welcome">
  <button type="button" class="sn-btn" id="llp-skip"></button>
  <p class="sn-hint">Text size, contrast and motion settings are in Profile, top right.</p>
</div>`;
  body.appendChild(dlg);

  const $ = s => dlg.querySelector(s);
  const title = $('#llp-title');

  /* ---------- move the existing account / sync UI inside ---------- */
  const acct = doc.getElementById('account');
  const fields = acct && acct.querySelector('fieldset');
  const cloud = !!fields && !fields.disabled; // sync.js disables the fieldset when no cloud config
  dlg.dataset.llpCloud = cloud ? 'on' : 'off';
  let emailInput = null, pwInput = null, profileBox = null;

  if (acct) {
    acct.removeAttribute('style');
    acct.classList.remove('sn-panel');
    acct.classList.add('llp-account');
    acct.open = true;
    acct.addEventListener('toggle', () => { if (!acct.open) acct.open = true; });
    $('#llp-acct-slot').appendChild(acct);

    emailInput = acct.querySelector('[type=email]');
    pwInput = acct.querySelector('[type=password]');
    profileBox = acct.querySelector('#profile');
    const nameInput = profileBox && profileBox.querySelector('input');
    const wrap = (input, text) => {
      if (!input) return;
      const label = doc.createElement('label');
      label.className = 'llp-field';
      label.textContent = text;
      input.classList.add('sn-input');
      input.parentNode.insertBefore(label, input);
      label.appendChild(input);
    };
    wrap(emailInput, 'Email');
    wrap(pwInput, 'Password');
    wrap(nameInput, 'Display name');
    acct.querySelectorAll('button').forEach(b => {
      b.type = 'button';
      if (['signup', 'signin', 'sync'].includes(b.value)) b.classList.add('primary');
    });

    // Enter submits the visible action (the original markup has no <form>).
    acct.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || e.isComposing || e.target.tagName !== 'INPUT') return;
      const btn = e.target.closest('#login')
        ? acct.querySelector('#login button[value="' + mode + '"]')
        : acct.querySelector('#profile button[value="name"]');
      if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
    });
  }

  /* ---------- state painting ---------- */
  let mode = store.get(ONBOARD_KEY) === 'account' ? 'signin' : 'signup';
  let signedIn = false;

  function setMode(m) {
    mode = m;
    dlg.dataset.llpMode = m;
    if (pwInput) pwInput.autocomplete = m === 'signup' ? 'new-password' : 'current-password';
    const r = $('input[name=llp-mode][value="' + m + '"]');
    if (r) r.checked = true;
    paintAccountHint();
  }

  function paintAccountHint() {
    const hint = $('#llp-acct-hint');
    if (!cloud) hint.textContent = 'Accounts and sync are not set up in this build. Everything stays on this device. Use DATA to export a backup.';
    else if (signedIn) hint.textContent = 'Sync is automatic while signed in: finished workouts sync on open, on finish and when you return. Tap Sync to force it. Workouts logged while signed out stay on this device.';
    else if (mode === 'signup') hint.textContent = 'Back up finished workouts and sync them between your phone and Mac. You may need to confirm your email before your first sign-in.';
    else hint.textContent = 'Sign in to sync finished workouts. Workouts logged while signed out stay on this device, separate from your account.';
  }

  paintIdentity = function () {
    const name = prefs.callsign.trim();
    const initial = name ? Array.from(name)[0].toUpperCase() : '';
    const email = emailInput && emailInput.value.trim();
    const status = !cloud ? 'On this device' : signedIn ? 'Signed in' + (email ? ' · ' + email : '') : 'Local mode · not signed in';
    const orb = $('.llp-orb');
    orb.querySelector('b').textContent = initial;
    if (initial) orb.dataset.initial = ''; else delete orb.dataset.initial;
    $('#llp-status').textContent = (name ? name + ' · ' : '') + status;
    doc.querySelectorAll('.llp-trigger').forEach(paintTrigger);
  };

  function paintTrigger(b) {
    const name = prefs.callsign.trim();
    const initial = name ? Array.from(name)[0].toUpperCase() : '';
    b.querySelector('b').textContent = initial;
    if (initial) b.dataset.initial = ''; else delete b.dataset.initial;
    b.dataset.state = signedIn ? 'in' : 'out';
    b.setAttribute('aria-label', 'Profile and settings' + (signedIn ? ', signed in' : ''));
  }

  function paintLaunch() {
    const s = $('input[name=llp-launch]');
    if (s) s.checked = store.get(ONBOARD_KEY) === 'account';
  }

  function syncState() {
    const now = !!profileBox && !profileBox.hidden;
    const changed = now !== signedIn;
    signedIn = now;
    dlg.dataset.llpAuth = now ? 'in' : 'out';
    if (now && changed) {
      store.set(ONBOARD_KEY, 'account');
      if (dlg.dataset.llpView === 'welcome') { setView('profile'); title.focus({ preventScroll: true }); }
    }
    paintAccountHint();
    paintIdentity();
    paintLaunch();
  }
  if (profileBox) new MutationObserver(syncState).observe(profileBox, { attributes: true, attributeFilter: ['hidden'] });

  syncControls = function () {
    const check = (name, v) => { const r = $('input[name=' + name + '][value="' + v + '"]'); if (r) r.checked = true; };
    check('llp-accent', prefs.accent);
    check('llp-text', prefs.text);
    check('llp-motion', prefs.motion);
    $('input[name=llp-stars]').checked = prefs.stars;
    $('input[name=llp-contrast]').checked = prefs.contrast;
    $('input[name=llp-big]').checked = prefs.big;
    const cs = $('input[name=llp-callsign]');
    if (doc.activeElement !== cs) cs.value = prefs.callsign;
  };

  /* ---------- views ---------- */
  function setView(view) {
    const ob = store.get(ONBOARD_KEY);
    dlg.dataset.llpView = view;
    if (view === 'welcome') {
      const back = ob === 'account';
      title.textContent = back ? 'Welcome back' : 'Welcome to Lift Log';
      $('#llp-kicker').textContent = back ? 'READY FOR LAUNCH' : 'FIRST LAUNCH';
      $('#llp-hero-copy').textContent = !cloud
        ? 'Your workouts, predictions and history are stored on this device. Accounts and sync are not set up in this build.'
        : back
          ? 'Sign in to sync your finished workouts, or keep logging on this device for now.'
          : 'Create an account to back up finished workouts and sync them between devices. Prefer to stay offline? Keep everything on this device and sign up later from Profile.';
      $('#llp-skip').textContent = !cloud ? 'Get started' : back ? 'Not now' : 'Continue on this device';
      setMode(back ? 'signin' : 'signup');
    } else {
      title.textContent = 'Profile';
      setMode(mode);
    }
    paintIdentity();
  }

  function open(view) {
    setView(view);
    syncControls();
    paintLaunch();
    if (!dlg.open) {
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      root.classList.add('llp-lock');
    }
    requestAnimationFrame(() => title.focus({ preventScroll: true }));
  }

  function close() {
    if (typeof dlg.close === 'function') dlg.close();
    else { dlg.removeAttribute('open'); dlg.dispatchEvent(new Event('close')); }
  }

  dlg.addEventListener('close', () => {
    root.classList.remove('llp-lock');
    // Dismissing the very first prompt counts as choosing local, so it does not nag every launch.
    if (dlg.dataset.llpView === 'welcome' && !store.get(ONBOARD_KEY)) store.set(ONBOARD_KEY, 'local');
    const t = doc.querySelector('.llp-trigger');
    if (t) t.focus({ preventScroll: true });
  });

  $('.llp-close').addEventListener('click', close);
  $('#llp-skip').addEventListener('click', close);

  // Backdrop click closes Profile, but not the launch prompt (avoids accidental dismissal).
  dlg.addEventListener('click', e => {
    if (e.target !== dlg || dlg.dataset.llpView === 'welcome') return;
    const r = dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });

  /* ---------- controls ---------- */
  dlg.addEventListener('change', e => {
    const t = e.target, n = t.name;
    if (n === 'llp-mode') return setMode(t.value);
    if (n === 'llp-launch') { store.set(ONBOARD_KEY, t.checked ? 'account' : 'local'); return; }
    if (n === 'llp-accent') prefs.accent = t.value;
    else if (n === 'llp-text') prefs.text = t.value;
    else if (n === 'llp-motion') prefs.motion = t.value;
    else if (n === 'llp-stars') prefs.stars = t.checked;
    else if (n === 'llp-contrast') prefs.contrast = t.checked;
    else if (n === 'llp-big') prefs.big = t.checked;
    else return;
    savePrefs();
    apply();
  });
  $('input[name=llp-callsign]').addEventListener('input', e => {
    prefs.callsign = e.target.value.slice(0, 24);
    savePrefs();
    paintIdentity();
  });

  /* ---------- header trigger (header is re-rendered on every app render) ---------- */
  function ensureTrigger() {
    const h = doc.querySelector('#app > header');
    if (!h || h.querySelector('.llp-trigger')) return;
    const b = doc.createElement('button');
    b.type = 'button';
    b.className = 'llp-trigger';
    b.setAttribute('aria-haspopup', 'dialog');
    b.innerHTML = '<b aria-hidden="true"></b>' + USER_SVG;
    b.addEventListener('click', () => open('profile'));
    h.appendChild(b);
    paintTrigger(b);
  }
  const app = doc.getElementById('app');
  if (app) new MutationObserver(ensureTrigger).observe(app, { childList: true });

  /* ---------- boot ---------- */
  syncState();
  syncControls();
  ensureTrigger();
  const onboarded = store.get(ONBOARD_KEY);
  if (!onboarded || (cloud && onboarded === 'account')) open('welcome');

  window.LiftProfile = { open: () => open('profile'), welcome: () => open('welcome') };
})();
