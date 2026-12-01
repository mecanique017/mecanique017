// @ts-check
// Mises à jour de l'application installée : on vérifie s'il existe une nouvelle version à chaque retour
// sur l'appli, et quand elle est prête on propose « Mettre à jour » (rechargement ; la progression est conservée).
// Sans ce bandeau, une appli restée ouverte en arrière-plan (iPhone) pouvait afficher longtemps l'ancienne version.

let shown = false;
function showBanner() {
  if (shown) return;
  shown = true;
  const bar = document.createElement('div');
  bar.className = 'sw-update';
  bar.setAttribute('role', 'status');
  const txt = document.createElement('span');
  txt.textContent = '✨ Nouvelle version disponible';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'Mettre à jour';
  btn.onclick = () => { btn.disabled = true; location.reload(); };
  const close = document.createElement('button');
  close.type = 'button'; close.className = 'sw-update-x'; close.textContent = '✕'; close.setAttribute('aria-label', 'Plus tard');
  close.onclick = () => bar.remove();
  bar.append(txt, btn, close);
  document.body.append(bar);
}

/** Enregistre le service worker et surveille ses mises à jour. @param {string} url */
export function registerServiceWorker(url) {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register(url).then((reg) => {
    const check = () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); };
    document.addEventListener('visibilitychange', check);
    setInterval(check, 30 * 60 * 1000);
  }).catch(() => { /* l'app fonctionne aussi sans */ });
  // Nouvelle version activée (skipWaiting + clients.claim) : on le signale, sans interrompre un exercice en cours.
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) showBanner(); });
}
