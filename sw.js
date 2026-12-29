// Offline support. The page is fetched fresh when online, so new versions arrive by themselves;
// without a connection (or on a very slow one) the saved copy opens instead.
// Bump the number only when a font or icon changes.
const CACHE = 'beadmap-v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'fonts/fredoka-latin-wght-normal.woff2', 'fonts/nunito-latin-wght-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // other apps on the same github.io address have caches too: only remove our own old ones
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('beadmap-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function page(e) {
  const cache = await caches.open(CACHE), saved = await cache.match('./');
  const fresh = fetch(e.request.url, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await cache.put('./', r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  if (!saved) return fresh;
  const slow = new Promise(ok => setTimeout(() => ok(saved), 3000));
  return Promise.race([fresh.then(r => (r.ok ? r : saved)).catch(() => saved), slow]);
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.respondWith(page(e));
  else e.respondWith(caches.open(CACHE).then(c => c.match(e.request)).then(r => r || fetch(e.request)));
});
