// Service worker: lets the app open offline after the first visit.
// Bump CACHE when releasing a new version so phones pick up the update.
// v1.9: this site (billlygene.github.io) also holds Personal Evaluation. Each app now clears
// only its own saved copies, so updating one app no longer wipes the other's offline copy.
const PREFIX = 'trade-journal-';
const CACHE = PREFIX + 'v2.0';
const FILES = ['./', './index.html', './manifest.json', './manifest-blue.json', './icon.svg', './icon-192.png', './icon-512.png', './icon-blue.svg', './icon-blue-192.png', './icon-blue-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.indexOf(PREFIX) === 0 && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const isPage = req.mode === 'navigate' || /\/(index\.html)?$/.test(new URL(req.url).pathname);
  if (isPage) {
    // Network first, so updates reach the user. Fall back to the cached copy when offline.
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); }
          return res;
        })
        .catch(() => caches.open(CACHE).then(c => c.match('./index.html').then(r => r || c.match('./'))))
    );
    return;
  }
  // Other files (icons, manifest): cache first (this app's cache only), then network.
  event.respondWith(caches.open(CACHE).then(c => c.match(req)).then(r => r || fetch(req)));
});
