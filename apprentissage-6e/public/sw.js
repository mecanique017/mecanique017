// Service worker de CAP Études : l'application fonctionne entièrement hors ligne une fois installée.
// À chaque modification des fichiers, incrémenter VERSION pour que les appareils se mettent à jour.
const VERSION = 'mission6e-v29';
const ASSETS = [
  './',
  './css/styles.css',
  './icons/apple-touch-icon.png',
  './icons/favicon-64.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/qr-code.png',
  './index.html',
  './js/app.js',
  './js/content/5e/calculs-triangles.js',
  './js/content/5e/moyen-age.js',
  './js/content/5e/passe-compose.js',
  './js/content/5e/preterit.js',
  './js/content/5e/relatifs.js',
  './js/content/anglais/grammaire.js',
  './js/content/anglais/nombres-dates.js',
  './js/content/anglais/vocabulaire.js',
  './js/content/bank.js',
  './js/content/college/equations.js',
  './js/content/college/fonctions.js',
  './js/content/college/puissances.js',
  './js/content/college/pythagore.js',
  './js/content/foot/anglais-foot.js',
  './js/content/foot/foot-monde.js',
  './js/content/foot/francais-foot.js',
  './js/content/foot/maths-foot.js',
  './js/content/foot/sport-sante.js',
  './js/content/francais/accord-sujet-verbe.js',
  './js/content/francais/accords-gn.js',
  './js/content/francais/classes-grammaticales.js',
  './js/content/francais/conjugaison-engine.js',
  './js/content/francais/conjugaison.js',
  './js/content/francais/dictees.js',
  './js/content/francais/figures-de-style.js',
  './js/content/francais/fonctions.js',
  './js/content/francais/homophones.js',
  './js/content/francais/lecture.js',
  './js/content/francais/vocabulaire.js',
  './js/content/graph-meta.js',
  './js/content/histoire-geo/antiquite.js',
  './js/content/histoire-geo/empire-romain.js',
  './js/content/histoire-geo/habiter.js',
  './js/content/histoire-geo/prehistoire.js',
  './js/content/histoire-geo/reperes.js',
  './js/content/index.js',
  './js/content/jeux/carte-data.js',
  './js/content/jeux/fiches.js',
  './js/content/jeux/mots.js',
  './js/content/lycee/derivation.js',
  './js/content/lycee/fonctions-reference.js',
  './js/content/lycee/limites.js',
  './js/content/lycee/second-degre.js',
  './js/content/lycee/suites.js',
  './js/content/math-tex.js',
  './js/content/maths/calcul.js',
  './js/content/maths/fractions.js',
  './js/content/maths/geometrie.js',
  './js/content/maths/grandeurs.js',
  './js/content/maths/nombres.js',
  './js/content/maths/proportionnalite.js',
  './js/content/sciences/energie.js',
  './js/content/sciences/matiere.js',
  './js/content/sciences/technologie.js',
  './js/content/sciences/terre.js',
  './js/content/sciences/vivant.js',
  './js/core/adaptive.js',
  './js/core/ai-prompts.js',
  './js/core/backup.js',
  './js/core/crossword.js',
  './js/core/errors.js',
  './js/core/exercise.js',
  './js/core/family-api.js',
  './js/core/family.js',
  './js/core/gamification.js',
  './js/core/generator.js',
  './js/core/graph.js',
  './js/core/merge.js',
  './js/core/missions.js',
  './js/core/rewards.js',
  './js/core/speech.js',
  './js/core/state.js',
  './js/core/theme.js',
  './js/core/utils.js',
  './js/ui/dom.js',
  './js/ui/engage.js',
  './js/ui/extras.js',
  './js/ui/figure.js',
  './js/ui/graph-view.js',
  './js/ui/jeux.js',
  './js/ui/player.js',
  './js/ui/progression.js',
  './js/ui/speech-player.js',
  './js/vendor/qrcode.js',
  './manifest.webmanifest',
  './vendor/katex/LICENSE.txt',
  './vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  './vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  './vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  './vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2',
  './vendor/katex/katex.min.css',
  './vendor/katex/katex.min.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('mission6e-') && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Réseau d'abord (pour avoir la dernière version), cache en secours (hors ligne).
// Les appels à l'API (serveur local ou API Claude) ne sont jamais mis en cache.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.includes('/api/')) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))),
  );
});
