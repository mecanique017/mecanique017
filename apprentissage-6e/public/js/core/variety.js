// @ts-check
// Variété des questions : éviter de revoir trop souvent les mêmes, d'une séance à l'autre.
// • topicKey : empreinte de la QUESTION, indépendante de l'ordre des réponses (sinon une même question
//   aux choix mélangés passait pour « nouvelle ») ;
// • mémoire des dernières questions vues par chapitre, conservée sur l'appareil (localStorage, petite taille) ;
// • pickFresh : produit plusieurs candidats et garde une question jamais vue, ou à défaut la plus ANCIENNE.
// Ne contient aucune donnée personnelle : seulement des empreintes numériques de questions.

const KEY = 'app6e.vus.v1';
const PER_CHAPTER = 80;   // dernières questions mémorisées par chapitre
const MAX_CHAPTERS = 200;

/** @type {Map<string, string[]>} chapitre → empreintes (de la plus ancienne à la plus récente) */
let memory = new Map();
let loaded = false;
let saveTimer = null;

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = JSON.parse(globalThis.localStorage?.getItem(KEY) || '{}');
    if (raw && typeof raw === 'object') {
      for (const [k, v] of Object.entries(raw)) if (Array.isArray(v)) memory.set(k, v.filter((x) => typeof x === 'string').slice(-PER_CHAPTER));
    }
  } catch { /* stockage indisponible : mémoire de session seulement */ }
}
function save() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try {
      const entries = [...memory.entries()].slice(-MAX_CHAPTERS);
      globalThis.localStorage?.setItem(KEY, JSON.stringify(Object.fromEntries(entries)));
    } catch { /* plein ou navigation privée */ }
  }, 400);
}

const hash = (/** @type {string} */ s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };

/**
 * Empreinte d'une question, indépendante de l'ordre des choix ou des étiquettes.
 * @param {any} ex exercice validé
 */
export function topicKey(ex) {
  if (!ex) return '';
  const sorted = (/** @type {string[]|undefined} */ a) => (a || []).slice().sort().join('|');
  return hash([ex.type, ex.question, ex.statement, ex.text, ex.passage?.slice(0, 60),
    ex.type === 'ordre' ? sorted(ex.items) : '',
    ex.type === 'qcm' ? sorted(ex.choices) : ''].join('#'));
}

/** Rang d'ancienneté d'une question déjà vue (0 = la plus ancienne), ou -1 si jamais vue. */
export function seenRank(chapterId, key) {
  load();
  return (memory.get(chapterId) || []).indexOf(key);
}
/** Mémorise qu'une question vient d'être proposée. */
export function markSeen(chapterId, key) {
  if (!chapterId || !key) return;
  load();
  const list = (memory.get(chapterId) || []).filter((k) => k !== key);
  list.push(key);
  memory.delete(chapterId); // réinsertion en fin : chapitres récents conservés en priorité
  memory.set(chapterId, list.slice(-PER_CHAPTER));
  save();
}

/**
 * Choisit une question « fraîche ».
 * @template T
 * @param {() => ({ ex: any, chapterId: string } & T) | null} make fabrique un candidat (ou null)
 * @param {{ tries?: number, exclude?: Set<string> }} [opts] exclude : empreintes déjà prises dans la série
 * @returns {({ ex: any, chapterId: string, key: string } & T) | null}
 */
export function pickFresh(make, { tries = 24, exclude } = {}) {
  let best = null, bestRank = Infinity, fallback = null;
  for (let k = 0; k < tries; k++) {
    const c = make();
    if (!c || !c.ex) continue;
    const key = topicKey(c.ex);
    const cand = { ...c, key };
    if (exclude?.has(key)) { fallback = fallback || cand; continue; }
    const rank = seenRank(c.chapterId, key);
    if (rank < 0) { markSeen(c.chapterId, key); return cand; } // jamais vue : parfait
    if (rank < bestRank) { best = cand; bestRank = rank; }    // sinon : la plus anciennement vue
  }
  const chosen = best || fallback;
  if (chosen) markSeen(chosen.chapterId, chosen.key);
  return chosen;
}

/** Pour les tests : repart d'une mémoire vide. */
export function resetVariety() { memory = new Map(); loaded = true; }
