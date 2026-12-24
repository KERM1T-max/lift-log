// Offline support: network first so updates land, cache as fallback at the gym.
const CACHE = 'liftlog-orbit-v12';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg','./focus.js','./coach.js','./atlas.js','./catalog.js','./orbit.css'];
// Only the shipped app files are ever cached. Test pages (test-seed.html, coach-test.js) and
// anything else pass straight to the network and are never kept offline.
FILES.push('./current.js','./profile.js','./sync.js','./config.js');
const SHIPPED = new Set(FILES.map(f => new URL(f, self.registration.scope).pathname));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('liftlog-orbit-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin || !SHIPPED.has(url.pathname)) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(res => {
        // Never replace a good cached copy with an error page.
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
