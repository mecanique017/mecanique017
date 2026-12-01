// Journal des erreurs d'interface (les 20 dernières), consultable dans l'espace parents.
// Aucune donnée personnelle : message, emplacement (route) et date seulement. Jamais envoyé sur Internet.
const KEY = 'app6e.errors.v1';
const MAX = 20;

export function logError(err, where = '') {
  const entry = {
    at: new Date().toISOString(),
    where: String(where || (typeof location !== 'undefined' ? location.hash : '')).slice(0, 80),
    message: String(err?.message || err || 'Erreur inconnue').slice(0, 200),
  };
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    list.unshift(entry);
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX)));
  } catch { /* stockage indisponible : on n'insiste pas */ }
  return entry;
}
export function errorLog() {
  try { const l = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(l) ? l : []; } catch { return []; }
}
export function clearErrorLog() { try { localStorage.removeItem(KEY); } catch { /* */ } }
