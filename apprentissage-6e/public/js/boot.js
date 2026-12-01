// Garde-fou de démarrage (script classique, chargé AVANT l'application).
// Si l'application ne démarre pas (fichiers de deux versions mélangés après une mise à jour, cache abîmé…),
// on répare automatiquement : désinscription du service worker, suppression des caches de l'appli, rechargement.
// La progression (localStorage) n'est JAMAIS touchée. En cas de nouvel échec, un bouton « Réparer » s'affiche.
(function () {
  'use strict';
  var KEY = 'cap.boot-repair';
  var DELAY = 9000; // délai maximal de démarrage avant de considérer l'appli bloquée
  var failed = false;

  function repair() {
    var tasks = [];
    if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
      tasks.push(navigator.serviceWorker.getRegistrations().then(function (regs) { return Promise.all(regs.map(function (r) { return r.unregister(); })); }).catch(function () {}));
    }
    if (window.caches && caches.keys) {
      tasks.push(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k.indexOf('mission6e-') === 0; }).map(function (k) { return caches.delete(k); })); }).catch(function () {}));
    }
    return Promise.all(tasks).then(function () {
      var url = location.pathname + '?r=' + Date.now() + location.hash;
      location.replace(url);
    });
  }

  function showPanel() {
    if (document.getElementById('boot-repair')) return;
    var box = document.createElement('div');
    box.id = 'boot-repair';
    box.setAttribute('role', 'alert');
    box.style.cssText = 'position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:24px;background:#f4f2ff;font-family:system-ui,sans-serif;color:#1d1b3a;text-align:center';
    var inner = document.createElement('div');
    inner.style.cssText = 'max-width:420px';
    var h = document.createElement('h1'); h.textContent = '🔧 CAP Études doit se mettre à jour'; h.style.fontSize = '1.4rem';
    var p = document.createElement('p'); p.textContent = 'Une nouvelle version est arrivée et l’ancienne est restée en mémoire. Appuie sur le bouton : ta progression est conservée.';
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = '🔄 Réparer et ouvrir l’application';
    b.style.cssText = 'font:inherit;font-weight:800;font-size:1.05rem;padding:14px 20px;border:0;border-radius:14px;background:#6c47ff;color:#fff;cursor:pointer';
    b.onclick = function () { b.disabled = true; b.textContent = 'Réparation…'; try { sessionStorage.removeItem(KEY); } catch (e) { /* */ } repair(); };
    inner.appendChild(h); inner.appendChild(p); inner.appendChild(b);
    box.appendChild(inner);
    (document.body || document.documentElement).appendChild(box);
  }

  function fail() {
    if (failed || window.__capReady) return;
    failed = true;
    var already = false;
    try { already = sessionStorage.getItem(KEY) === '1'; } catch (e) { /* navigation privée */ }
    if (!already) {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* */ }
      repair(); // 1re tentative : réparation automatique et silencieuse
    } else {
      showPanel(); // déjà réparé une fois sans succès : on laisse la main à l'utilisateur
    }
  }

  // Erreurs de chargement des modules (export introuvable, fichier manquant…) avant que l'appli soit prête.
  window.addEventListener('error', function (e) {
    if (window.__capReady) return;
    var t = e && e.target;
    var isScript = t && t.tagName === 'SCRIPT';
    var isSyntax = e && e.error && (e.error.name === 'SyntaxError' || e.error.name === 'TypeError' || e.error.name === 'ReferenceError');
    if (isScript || isSyntax) fail();
  }, true);
  window.addEventListener('unhandledrejection', function (e) {
    if (!window.__capReady && e && e.reason && /import|module|fetch/i.test(String(e.reason.message || e.reason))) fail();
  });
  setTimeout(function () { if (!window.__capReady) fail(); }, DELAY);

  // Démarrage réussi : on efface le témoin de réparation.
  window.__capBooted = function () {
    window.__capReady = true;
    try { sessionStorage.removeItem(KEY); } catch (e) { /* */ }
    var panel = document.getElementById('boot-repair');
    if (panel) panel.remove();
  };
})();
