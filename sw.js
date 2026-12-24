// Offline support: keeps a copy of the app on the device so it opens with no internet.
// Cache first (instant, works offline), then quietly refresh the copy when online.
// The app itself checks for a newer version and offers an "Update now" button.
const CACHE = 'shotclock-v4';
const FILES = ['./',   // not index.html: Cloudflare Pages redirects it to ./, and a saved redirect won't open
  './manifest.webmanifest', './pt-icon-192.png', './pt-icon-512.png', './pt-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.searchParams.has('check')) return; // update check: always ask the server
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request)
      .then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; })
      .catch(() => null);
    if (hit) { e.waitUntil(fresh); return hit; }
    return (await fresh) || (e.request.mode === 'navigate' ? cache.match('./') : Response.error());
  }));
});
