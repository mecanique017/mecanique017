// Service worker de « CAP Études · Parents » : l'interface s'ouvre hors ligne (dernières données en cache local).
// Les appels à la base (Supabase) ne passent jamais par le cache.
const VERSION = 'mission6e-parents-v8';
const ASSETS = [
  './', './index.html', './app.js', './parents.css', './manifest.webmanifest',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  '../css/styles.css', '../js/ui/dom.js', '../js/core/family-api.js', '../js/core/merge.js', '../js/vendor/qrcode.js',
  '../js/ui/avatar-picker.js', '../js/content/avatars.js',
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('mission6e-parents-') && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req)
      .then((res) => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))),
  );
});
