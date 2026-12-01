// Service worker de « CAP Études · Parents » : l'interface s'ouvre hors ligne (dernières données en cache local).
// Les appels à la base (Supabase) ne passent jamais par le cache.
const VERSION = 'mission6e-parents-v10';
const ASSETS = [
  './', './index.html', './app.js', './parents.css', './manifest.webmanifest',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  '../css/styles.css', '../js/ui/dom.js', '../js/core/family-api.js', '../js/core/merge.js', '../js/vendor/qrcode.js',
  '../js/ui/avatar-picker.js', '../js/content/avatars.js', '../js/boot.js', '../js/ui/sw-update.js',
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))  /* jamais de copie HTTP périmée dans le cache hors ligne */)); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('mission6e-parents-') && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    // cache: 'no-cache' : on revalide toujours auprès du serveur (le cache HTTP de GitHub Pages garde 10 min),
    // sinon des fichiers de deux versions différentes peuvent se mélanger juste après une mise à jour.
    (req.mode === 'navigate' ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req, { cache: 'no-cache' }))
      .then((res) => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))),
  );
});
