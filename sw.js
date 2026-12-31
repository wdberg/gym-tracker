/* Service worker: makes the app work offline and auto-update.
 * Bump CACHE_VERSION (and APP_VERSION in index.html) whenever you release changes —
 * the deploy workflow also stamps a unique build id below so every push triggers an update. */
const CACHE_VERSION = 'v2.21.0';
const BUILD_ID = '__BUILD_ID__';
const CACHE = `gym-tracker-${CACHE_VERSION}-${BUILD_ID}`;
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon.svg', 'vendor/supabase.js'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      // Only this app's old copies: other apps on the same address keep theirs in the same place.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('gym-tracker-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

// Network first (so you always get the newest version when online). The saved copy is used when offline, when the
// site answers with an error, and when there is no answer within 4 seconds. After that, the next requests do not wait.
let slowAt = 0;
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  let answered = false;
  const network = fetch(req).finally(() => { answered = true; }).then((res) => {
    slowAt = 0;
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  });
  const saved = () => caches.open(CACHE).then((c) => c.match(req).then((r) => r || (req.mode === 'navigate' ? c.match('index.html') : undefined)));
  const timeout = new Promise((resolve) => {
    setTimeout(() => { if (!answered) slowAt = Date.now(); resolve(); }, Date.now() - slowAt < 30000 ? 0 : 4000);
  });
  event.waitUntil(network.catch(() => {}));
  event.respondWith(
    Promise.race([network, timeout]).catch(() => {})
      .then((res) => (res && (res.ok || res.type === 'opaqueredirect') ? res : saved().then((r) => r || network))),
  );
});
