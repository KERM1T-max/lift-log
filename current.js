/* current.js: Current Workout for Lift Log.
 * Load AFTER the inline app script (last tag before </body>).
 * The app keeps its state private, so this file works only through:
 *  - the rendered DOM (#app, body[data-view], [data-a], [data-tab], [data-f]),
 *  - the app's own localStorage writes (observed, never altered),
 *  - its own record 'liftlog-current' = { [storageKey]: startMs }.
 * It reuses the existing logger: no new tabs, no new state in the app's data.
 */
(() => {
'use strict';
if (new URLSearchParams(location.search).has('overlay')) return;

const REC = 'liftlog-current';
const store = window.localStorage;
const proto = Storage.prototype, rawGet = proto.getItem, rawSet = proto.setItem;
// Workout logs: 'liftlog' when signed out, 'liftlog-preview:<account uuid>' when signed in.
const isDataKey = k => typeof k === 'string' && /^liftlog(?:-preview:[0-9a-f-]+)?$/.test(k);
const mobile = matchMedia('(max-width: 899px)');
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let app = null, activeKey = null, live = false, lastAction = '', lastSummary = '', hiddenAt = 0;

// ---------- own record: start time of the live workout, per account storage key ----------
function readRec() {
  try { const r = JSON.parse(rawGet.call(store, REC)); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; }
}
function writeRec(r) {
  for (const k of Object.keys(r)) if (!(r[k] > 0)) delete r[k];
  rawSet.call(store, REC, JSON.stringify(r));
}
const recKey = () => activeKey || '?';
const startOf = () => { const s = readRec()[recKey()]; return s > 0 ? s : 0; };
// A start recorded before the account key was known moves to that key once it is known.
function adoptPending() {
  const r = readRec();
  if (!activeKey || !(r['?'] > 0)) return;
  if (!(r[activeKey] > 0)) r[activeKey] = r['?'];
  delete r['?']; writeRec(r);
}

// ---------- observe the app's saves (draft started / finished / cancelled) ----------
function draftOf(raw) {
  if (raw == null) return null;
  try { const d = JSON.parse(raw); return d && d.draft && typeof d.draft === 'object' ? d.draft : null; }
  catch (e) { return undefined; } // unreadable: ignore, the app handles it
}
const isLive = d => !!d && d.editId == null; // editing a saved session is not a timed workout

proto.setItem = function (k, v) {
  rawSet.call(this, k, v);
  if (this === store && isDataKey(k)) {
    if (activeKey !== k) { activeKey = k; adoptPending(); }
    const d = draftOf(String(v));
    if (d !== undefined) setState(isLive(d), 'save');
  }
};
// load() after an account switch reads the new key first; track it so starts stay per account.
proto.getItem = function (k) {
  const v = rawGet.call(this, k);
  if (this === store && isDataKey(k) && activeKey !== k) { activeKey = k; adoptPending(); }
  return v;
};

function setState(next, source) {
  const r = readRec(), k = recKey();
  if (next) {
    if (!(r[k] > 0)) { r[k] = Date.now(); writeRec(r); }
  } else if (r[k] > 0) {
    const ms = Date.now() - r[k];
    delete r[k]; writeRec(r);
    if (source === 'save' && live) {
      if (lastAction === 'finish') toast('Workout saved \u00b7 ' + fmt(ms) + lastSummary);
      else if (lastAction === 'discard') toast('Workout cancelled');
    }
  }
  live = next;
  if (source === 'save') lastAction = '';
  document.body.classList.toggle('cw-live', live);
  if (!live) document.body.classList.remove('cw-lib');
}

// ---------- helpers ----------
function fmt(ms) {
  const t = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = t % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0');
}
const logSection = () => app.querySelector('.layout > section');
const domDraft = () => {
  const fin = app.querySelector('[data-a="finish"]');
  return { present: !!fin, editing: !!fin && /save changes/i.test(fin.textContent) };
};
const goLog = () => { const t = app.querySelector('[data-tab="log"]'); if (t) t.click(); };
function homeIfLive() { if (live && mobile.matches && document.body.dataset.view !== 'log') goLog(); }

function stats() {
  const sec = logSection(); if (!sec) return null;
  let done = 0, total = 0, vol = 0, lifts = 0, next = null;
  sec.querySelectorAll('.sn-card').forEach(card => {
    const rows = card.querySelectorAll('.ll-set'); if (!rows.length) return;
    lifts++;
    rows.forEach(row => {
      const w = row.querySelector('[data-f="w"]'), r = row.querySelector('[data-f="r"]');
      if (!w || !r) return;
      total++;
      if (w.value !== '' && r.value !== '') { done++; if (Number.isFinite(+w.value * +r.value)) vol += +w.value * +r.value; }
      else if (!next) next = { e: w.dataset.e, s: w.dataset.s, name: (card.querySelector('b') || {}).textContent || 'Next lift', n: +w.dataset.s + 1 };
    });
  });
  const unit = (sec.querySelector('[data-f="w"]') || {}).placeholder || '';
  return { done, total, vol: Math.round(vol), lifts, next, unit };
}

// ---------- UI ----------
function hero(sec) {
  const t = sec.querySelector('.sn-panel .sn-title');
  const el = document.createElement('section');
  el.className = 'cw-hero';
  el.setAttribute('aria-label', 'Current workout');
  el.innerHTML =
    '<div class="cw-orbit"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="cw-track" cx="50" cy="50" r="44"/><circle class="cw-arc" cx="50" cy="50" r="44" pathLength="100"/></svg>'
    + '<div class="cw-core"><span class="cw-clock" data-cw-clock role="timer" aria-label="Elapsed workout time">0:00</span><small>ELAPSED</small></div></div>'
    + '<div class="cw-body"><div class="cw-kicker"><i></i>CURRENT WORKOUT</div><div class="cw-name"></div>'
    + '<div class="cw-stats"><span><b data-cw="sets">0/0</b>SETS</span><span><b data-cw="vol">0</b>VOLUME</span><span><b data-cw="lifts">0</b>LIFTS</span></div>'
    + '<button class="cw-next" type="button" data-cw-act="next" hidden></button></div>'
    + '<div class="cw-actions"><button class="sn-btn primary" type="button" data-cw-act="finish">Finish workout</button>'
    + '<button class="sn-btn" type="button" data-cw-act="lib" aria-expanded="false">+ Library</button>'
    + '<button class="sn-btn" type="button" data-cw-act="cancel">Cancel</button></div>';
  el.querySelector('.cw-name').textContent = t ? t.textContent : 'Session';
  el.querySelector('[data-cw-act="lib"]').setAttribute('aria-expanded', String(document.body.classList.contains('cw-lib')));
  return el;
}
function chip() {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'cw-chip'; b.dataset.cwAct = 'resume';
  b.setAttribute('aria-label', 'Workout in progress. Resume logging');
  b.innerHTML = '<i></i><em>WORKOUT LIVE</em><span class="cw-clock" data-cw-clock>0:00</span><span aria-hidden="true">Resume \u203a</span>';
  return b;
}
function refreshStats() {
  const h = app.querySelector('.cw-hero'), st = stats(); if (!h || !st) return;
  h.querySelector('[data-cw="sets"]').textContent = st.done + '/' + st.total;
  h.querySelector('[data-cw="vol"]').textContent = st.vol.toLocaleString() + (st.unit ? ' ' + st.unit : '');
  h.querySelector('[data-cw="lifts"]').textContent = st.lifts;
  h.querySelector('.cw-arc').style.strokeDashoffset = String(100 - (st.total ? st.done / st.total * 100 : 0));
  const nx = h.querySelector('.cw-next');
  nx.hidden = !st.next;
  if (st.next) { nx.dataset.e = st.next.e; nx.dataset.s = st.next.s; nx.textContent = 'Next: ' + st.next.name + ' \u00b7 set ' + st.next.n + ' \u203a'; }
}
function tick() {
  if (!app) return;
  const els = app.querySelectorAll('[data-cw-clock]'); if (!els.length) return;
  const s = startOf(), txt = s ? fmt(Date.now() - s) : '0:00';
  els.forEach(e => { if (e.textContent !== txt) e.textContent = txt; });
}
function decorate() {
  app.querySelectorAll('.cw-hero,.cw-chip').forEach(n => n.remove());
  if (!live) return;
  const sec = logSection();
  if (document.body.dataset.view === 'log' && sec) { sec.prepend(hero(sec)); refreshStats(); }
  else { const tabs = app.querySelector('.sn-tabs'); if (tabs) tabs.after(chip()); }
  tick();
}
function toast(msg) {
  let t = document.getElementById('cw-toast');
  if (!t) { t = document.createElement('div'); t.id = 'cw-toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg; t.classList.add('on');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 4200);
}

// Each app render replaces #app's children. The DOM is the truth only when the log layout rendered
// (the app's error fallback shows DATA without updating body[data-view]).
function onRender() {
  if (document.body.dataset.view === 'log' && logSection()) {
    const d = domDraft();
    setState(d.present && !d.editing, 'dom');
  }
  decorate();
}

function resolveKey(domLive) {
  const cands = [];
  for (let i = 0; i < store.length; i++) { const k = store.key(i); if (isDataKey(k)) cands.push(k); }
  if (cands.length === 1) return cands[0];
  const r = readRec();
  const started = cands.filter(k => r[k] > 0 && isLive(draftOf(rawGet.call(store, k))));
  return domLive && started.length === 1 ? started[0] : null;
}

const STYLE = `
.cw-hero{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-areas:"orbit body" "act act";gap:12px 16px;align-items:center;padding:16px;border:1px solid rgba(var(--ph-rgb),.45);border-radius:18px;background:radial-gradient(circle at 12% 18%,rgba(var(--ph-rgb),.22),transparent 55%),linear-gradient(135deg,#1a1f4a,var(--panel) 62%);box-shadow:inset 0 0 0 1px #ffffff08,0 14px 40px #0006,0 0 32px rgba(var(--ph-rgb),.12);overflow:hidden}
.cw-hero::after{content:"";position:absolute;right:-60px;top:-70px;width:240px;height:240px;border:1px dashed rgba(var(--ph-rgb),.2);border-radius:50%;transform:rotate(-28deg) scaleY(.35);pointer-events:none}
.cw-orbit{grid-area:orbit;position:relative;width:112px;height:112px}
.cw-orbit svg{width:100%;height:100%;transform:rotate(-90deg)}
.cw-track{fill:none;stroke:rgba(var(--ph-rgb),.14);stroke-width:6}
.cw-arc{fill:none;stroke:var(--ph);stroke-width:6;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;filter:drop-shadow(0 0 4px rgba(var(--ph-rgb),.7))}
.cw-core{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}
.cw-clock{font:800 22px/1 ui-monospace,SFMono-Regular,Menlo,monospace;font-variant-numeric:tabular-nums}
.cw-core small,.cw-stats span{font-size:10px;letter-spacing:.14em;color:var(--mut)}
.cw-body{grid-area:body;min-width:0;display:flex;flex-direction:column;gap:6px;position:relative;z-index:1}
.cw-kicker{display:flex;align-items:center;gap:7px;font-size:11px;font-weight:800;letter-spacing:.18em;color:var(--ph)}
.cw-kicker i,.cw-chip i{flex:none;width:8px;height:8px;border-radius:50%;background:var(--ph);box-shadow:0 0 8px var(--ph)}
.cw-name{font-size:20px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cw-stats{display:flex;gap:14px;flex-wrap:wrap}
.cw-stats b{display:block;font-size:16px;color:var(--fg);letter-spacing:0;font-variant-numeric:tabular-nums}
.cw-next{align-self:flex-start;max-width:100%;min-height:36px;padding:6px 12px;border:1px solid rgba(var(--ph-rgb),.35);border-radius:99px;background:rgba(var(--ph-rgb),.1);color:var(--fg);font:inherit;font-size:13px;text-align:left;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cw-actions{grid-area:act;display:flex;gap:8px;position:relative;z-index:1}
.cw-actions .sn-btn{flex:1}
.cw-actions [data-cw-act=lib]{display:none}
.cw-chip{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;margin:2px 0 4px;padding:10px 16px;border:1px solid rgba(var(--ph-rgb),.5);border-radius:99px;background:linear-gradient(90deg,rgba(var(--ph-rgb),.18),#1a1f4acc);color:var(--fg);font:inherit;font-weight:700;cursor:pointer}
.cw-chip em{font-style:normal;color:var(--ph);font-size:12px;letter-spacing:.12em}
.cw-chip .cw-clock{font-size:15px;margin-left:auto}
#cw-toast{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));z-index:20;max-width:90vw;padding:10px 16px;border:1px solid rgba(var(--ph-rgb),.5);border-radius:12px;background:#10192aee;box-shadow:0 10px 30px #0008;font-weight:700;opacity:0;transform:translate(-50%,20px);pointer-events:none}
#cw-toast.on{opacity:1;transform:translate(-50%,0)}
@media(max-width:899px){.cw-actions [data-cw-act=lib]{display:block}body.cw-live[data-view=log] .layout>aside{display:none}body.cw-live.cw-lib[data-view=log] .layout>aside{display:flex}}
@media(max-width:380px){.cw-orbit{width:92px;height:92px}.cw-clock{font-size:18px}.cw-name{font-size:17px}}
@media(prefers-reduced-motion:no-preference){#cw-toast{transition:opacity .25s,transform .25s}.cw-arc{transition:stroke-dashoffset .4s ease-out}.cw-kicker i,.cw-chip i{animation:cw-pulse 1.8s ease-in-out infinite}}
@keyframes cw-pulse{50%{opacity:.35}}
`;

function init() {
  app = document.getElementById('app');
  if (!app || document.body.classList.contains('overlay')) return;
  const st = document.createElement('style'); st.id = 'cw-style'; st.textContent = STYLE; document.head.append(st);

  const d = domDraft();
  if (!activeKey) { activeKey = resolveKey(d.present && !d.editing); adoptPending(); }
  onRender();
  // The resume chip is a direct child of #app; mutations made only of it must not re-render (loop).
  const ours = n => n.nodeType === 1 && n.classList.contains('cw-chip');
  new MutationObserver(muts => {
    if (muts.some(m => [...m.addedNodes, ...m.removedNodes].some(n => !ours(n)))) onRender();
  }).observe(app, { childList: true });
  homeIfLive();

  // Capture phase runs before the app's handler, so the save that follows knows what caused it.
  document.addEventListener('click', ev => {
    const a = ev.target.closest('[data-a]');
    if (!a) return;
    lastAction = a.dataset.a;
    if (lastAction === 'finish') { const s = stats(); lastSummary = s && s.done ? ' \u00b7 ' + s.done + ' sets' : ''; }
  }, true);

  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-cw-act]'); if (!b) return;
    const act = b.dataset.cwAct;
    if (act === 'finish') { const f = app.querySelector('[data-a="finish"]'); if (f) f.click(); }
    else if (act === 'cancel') { const c = app.querySelector('[data-a="discard"]'); if (c) c.click(); }
    else if (act === 'resume') { goLog(); window.scrollTo(0, 0); }
    else if (act === 'lib') {
      const on = document.body.classList.toggle('cw-lib');
      b.setAttribute('aria-expanded', String(on));
      const lib = app.querySelector('.layout > aside');
      if (on && lib) lib.scrollIntoView({ block: 'start', behavior: calm() ? 'instant' : 'smooth' });
    } else if (act === 'next') {
      const inp = app.querySelector('[data-f="w"][data-e="' + b.dataset.e + '"][data-s="' + b.dataset.s + '"]');
      if (inp) { inp.scrollIntoView({ block: 'center', behavior: calm() ? 'instant' : 'smooth' }); inp.focus({ preventScroll: true }); }
    }
  });

  const onEntry = ev => { const f = ev.target.dataset && ev.target.dataset.f; if (live && (f === 'w' || f === 'r')) refreshStats(); };
  document.addEventListener('input', onEntry);
  document.addEventListener('change', onEntry);

  // Reopen: returning after 30s+ in the background, or from the back/forward cache, lands on the logger.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt >= 30000) homeIfLive();
    hiddenAt = 0; tick();
  });
  addEventListener('pageshow', e => { if (e.persisted) homeIfLive(); });

  setInterval(tick, 1000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
