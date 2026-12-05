// Orchestration de la génération : moteur local paramétrable + moteur IA (relais serveur) + réserve locale.
// SÉCURITÉ : le navigateur n'appelle JAMAIS l'API Claude directement et ne détient aucune clé.
// L'IA passe par un relais serveur : server.js (/api/generate) ou l'Edge Function Supabase « m6-ai ».
import { BUILTIN_CHAPTERS, gradeInfo } from '../content/index.js';

const gradeOrder = (g) => gradeInfo(g || '6e').order;
import { validateExercise } from './exercise.js';
import { makeRng, shuffle, signature } from './utils.js';
import { getState, poolGet, poolAdd, notion, reviewItems, dueReviewItems } from './state.js';
import { levelFromMastery } from './gamification.js';
import { pickFresh, topicKey, seenRank, markSeen } from './variety.js';
import { SUPABASE_URL, SUPABASE_KEY } from './family-api.js';

const rng = makeRng(Date.now());
const recent = []; // signatures récemment vues (évite les répétitions)
const remember = (sig) => { recent.push(sig); if (recent.length > 200) recent.shift(); };

export function allChapters() {
  return [...BUILTIN_CHAPTERS, ...getState().customChapters];
}
export const getChapter = (id) => allChapters().find((c) => c.id === id);

/** Niveau de difficulté adapté à la maîtrise de l'élève sur ce chapitre. */
export const adaptiveLevel = (chapterId) => levelFromMastery(notion(chapterId).mastery);

// --- Moteur local --------------------------------------------------------------
// Sélection ÉQUILIBRÉE des générateurs : on choisit toujours parmi les moins utilisés (compteurs par
// chapitre, conservés pendant la session), avec un tirage au hasard entre ex aequo. Résultat : sur une
// série, chaque type de question revient le même nombre de fois (± 1), sans motif répétitif.
const usage = new Map(); // chapterId -> compteurs par index de générateur
export function pickGenerator(chapter, r = rng) {
  const gens = chapter.generators;
  let counts = usage.get(chapter.id);
  if (!counts || counts.length !== gens.length) { counts = new Array(gens.length).fill(0); usage.set(chapter.id, counts); }
  const min = Math.min(...counts);
  const candidates = counts.map((c, i) => (c === min ? i : -1)).filter((i) => i >= 0);
  const i = candidates[Math.floor(r() * candidates.length)];
  counts[i]++;
  return { gen: gens[i], index: i };
}
export const generatorUsage = (chapterId) => [...(usage.get(chapterId) || [])];
export const resetGeneratorUsage = () => usage.clear();

function fromGenerators(chapter, level, count) {
  const out = [];
  const seen = new Set(); // empreintes déjà prises dans cette série : jamais deux fois la même question
  for (let n = 0; n < count; n++) {
    const c = pickFresh(() => {
      const { gen } = pickGenerator(chapter);
      // Variation de difficulté autour du niveau cible, orientée vers le haut (séries plus exigeantes).
      const r = rng();
      const lv = Math.min(3, Math.max(1, level + (r < 0.3 ? 1 : r < 0.35 ? -1 : 0)));
      return { ex: validateExercise(gen(rng, lv)), chapterId: chapter.id };
    }, { exclude: seen, tries: 30 });
    if (!c || seen.has(c.key)) continue;
    seen.add(c.key);
    out.push(c.ex);
  }
  return out;
}

/**
 * Construit une série locale (aucun réseau). Mélange éventuellement des exercices IA déjà en réserve.
 */
export function buildSeries(chapter, { count = 8, level } = {}) {
  level = level || adaptiveLevel(chapter.id);
  let list;
  if (chapter.series) {
    list = chapter.series(rng, level, count).map(validateExercise).filter(Boolean);
  } else if (chapter.generators?.length) {
    const pool = poolGet(chapter.id).filter((e) => seenRank(chapter.id, topicKey(e)) < 0);
    const fromPool = shuffle(rng, pool).slice(0, Math.min(pool.length, Math.floor(count / 4)));
    list = shuffle(rng, [...fromGenerators(chapter, level, count - fromPool.length), ...fromPool]);
  } else {
    // Module personnalisé : ses exercices + la réserve.
    const all = [...(chapter.exercises || []), ...poolGet(chapter.id)];
    // Les questions jamais vues d'abord, puis les plus anciennement vues.
    list = shuffle(rng, all).sort((a, b) => seenRank(chapter.id, topicKey(a)) - seenRank(chapter.id, topicKey(b))).slice(0, count);
  }
  list.forEach((e) => { remember(signature(e)); markSeen(chapter.id, topicKey(e)); });
  return list;
}

/** Défi chronométré : renvoie une fonction qui fabrique l'exercice suivant (types rapides uniquement). */
export function timedProvider(chapter, level) {
  level = level || adaptiveLevel(chapter.id);
  const FAST = ['qcm', 'trous', 'vraifaux', 'identification'];
  const used = new Set();
  return function next() {
    const c = pickFresh(() => {
      const { gen } = pickGenerator(chapter);
      const ex = validateExercise(gen(rng, level));
      return ex && FAST.includes(ex.type) && !ex.passage ? { ex, chapterId: chapter.id } : null;
    }, { exclude: used, tries: 40 });
    if (!c) return null;
    used.add(c.key);
    return c.ex;
  };
}
export const canChallenge = (chapter) => !!chapter?.generators?.length && !chapter.series && chapter.id !== 'dictees';

/** Série « À revoir » : d'abord les erreurs dues aujourd'hui (les plus fréquentes en tête), puis les autres. */
export function buildReviewSeries(chapterId, count = 8) {
  const due = dueReviewItems(chapterId);
  const dueSigs = new Set(due.map((r) => r.sig));
  const rest = reviewItems(chapterId).filter((r) => !dueSigs.has(r.sig));
  return [...due, ...rest].slice(0, count).map((r) => ({ ...r.exercise, _review: true, _chapterId: r.chapterId }));
}

/** Un exercice du chapitre au niveau demandé (difficulté adaptative en cours de série). */
export function oneExercise(chapter, level) {
  if (!chapter?.generators?.length || chapter.series) return null;
  const c = pickFresh(() => {
    const { gen } = pickGenerator(chapter);
    return { ex: validateExercise(gen(rng, level)), chapterId: chapter.id };
  }, { tries: 24 });
  if (!c) return null;
  remember(signature(c.ex));
  return c.ex;
}

// --- Défi du jour : 60 secondes, chapitres tirés au sort selon la date (les mêmes toute la journée) ---
export function dailyChallengeChapters(day, { grade = '6e' } = {}) {
  let h = 0;
  for (const c of day) h = (Math.imul(31, h) + c.charCodeAt(0)) | 0;
  const r = makeRng(h >>> 0);
  const order = gradeOrder(grade);
  // Chapitres de la classe de l'élève ; s'il y en a moins de 3, on complète avec les classes précédentes.
  const reachable = BUILTIN_CHAPTERS.filter((c) => canChallenge(c) && gradeOrder(c.grade) <= order);
  const current = reachable.filter((c) => (c.grade || '6e') === grade);
  const pool = current.length >= 3 ? current : reachable;
  const worked = pool.filter((c) => notion(c.id).attempts > 0);
  const base = worked.length >= 3 ? worked : pool;
  return shuffle(r, base).slice(0, 3);
}
export function dailyChallengeProvider(day, opts = {}) {
  const chapters = dailyChallengeChapters(day, opts);
  const providers = chapters.map((c) => ({ c, next: timedProvider(c, adaptiveLevel(c.id)) }));
  let i = 0;
  const next = () => {
    for (let k = 0; k < providers.length; k++) {
      const p = providers[i++ % providers.length];
      const ex = p.next();
      if (ex) return { ...ex, _chapterId: p.c.id };
    }
    return null;
  };
  return { chapters, next };
}

/** Suggestion du jour : la notion la plus fragile déjà travaillée, sinon une nouvelle. */
export function suggestChapter(subjectId) {
  const grade = getState().profile.grade || '6e';
  const me = gradeOrder(grade);
  const all = allChapters().filter((c) => c.custom || gradeOrder(c.grade) <= me);
  const chapters = subjectId ? all.filter((c) => c.subject === subjectId) : all;
  const worked = chapters.filter((c) => notion(c.id).attempts > 0);
  // Nouvelles notions : celles de la classe de l'élève d'abord.
  const fresh = chapters.filter((c) => notion(c.id).attempts === 0).sort((a, b) => Number((b.grade || '6e') === grade) - Number((a.grade || '6e') === grade));
  const weak = worked.filter((c) => notion(c.id).mastery < 70).sort((a, b) => notion(a.id).mastery - notion(b.id).mastery);
  if (weak.length && (rng() < 0.6 || !fresh.length)) return { chapter: weak[0], reason: 'À consolider' };
  if (fresh.length) return { chapter: fresh[0], reason: (fresh[0].grade || '6e') === grade ? 'Nouvelle notion de ta classe' : 'Révision des bases' };
  if (!worked.length) return { chapter: null };
  return { chapter: worked.sort((a, b) => notion(a.id).mastery - notion(b.id).mastery)[0], reason: 'Pour progresser encore' };
}

// --- Moteur IA -----------------------------------------------------------------
// Deux relais possibles, tous deux côté serveur :
//  1. « server » : le serveur Node (server.js) lancé sur l'ordinateur familial ;
//  2. « relay »  : l'Edge Function Supabase « m6-ai » (site publié), réservée aux familles liées.
export const RELAY_URL = `${SUPABASE_URL}/functions/v1/m6-ai`;
const LEGACY_DEVICE_KEY = 'app6e.ai-device.v1';

/** Supprime une éventuelle clé API enregistrée par une ancienne version (elle ne doit plus exister côté client). */
export function purgeLegacyKeys() {
  try { localStorage.removeItem(LEGACY_DEVICE_KEY); } catch { /* stockage indisponible */ }
}

const familyCode = () => { try { return JSON.parse(localStorage.getItem('app6e.family.v1'))?.code || ''; } catch { return ''; } };

let statusCache = null;
export async function aiStatus(force = false) {
  if (statusCache && !force) return statusCache;
  let server = { ai: false };
  try {
    const r = await fetch('api/health', { cache: 'no-store' });
    if (r.ok && (r.headers.get('content-type') || '').includes('json')) server = await r.json();
  } catch { /* pas de serveur : site statique ou hors ligne */ }
  if (server.ai) return (statusCache = { ai: true, mode: 'server', model: server.model });
  let relay = { ai: false };
  try {
    const r = await fetch(RELAY_URL, { headers: { apikey: SUPABASE_KEY }, cache: 'no-store' });
    if (r.ok) relay = await r.json();
  } catch { /* hors ligne */ }
  const linked = !!familyCode();
  if (relay.ai && linked) statusCache = { ai: true, mode: 'relay', model: relay.model };
  else statusCache = { ai: false, offline: !server.ok && !relay.ok, needsLink: relay.ai && !linked, relayReady: !!relay.ai };
  return statusCache;
}

function withTimeout(ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  return { signal: ctrl.signal, done: () => clearTimeout(timer) };
}

async function post(url, body, signal, headers = {}) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body), signal });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || `Erreur ${r.status}`);
  return data;
}

async function callApi(body, timeoutMs = 180000) {
  const st = await aiStatus();
  if (!st.ai) throw new Error(st.needsLink ? 'Pour utiliser l’IA, un parent doit d’abord relier l’appli (espace Parents → Application parents).' : 'La génération IA n’est pas disponible pour le moment.');
  const t = withTimeout(timeoutMs);
  try {
    return st.mode === 'relay'
      ? await post(RELAY_URL, { ...body, familyCode: familyCode() }, t.signal, { apikey: SUPABASE_KEY })
      : await post('api/generate', body, t.signal);
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('La génération a pris trop de temps. Réessaie dans un instant.');
    if (e instanceof TypeError) throw new Error('Pas de connexion internet : les exercices hors ligne restent disponibles !');
    throw e;
  } finally {
    t.done();
  }
}

function lessonText(chapter) {
  const l = chapter.lesson;
  if (!l) return '';
  return [l.intro, ...(l.rules || []).map((r) => `${r.title} : ${r.text} Ex. : ${(r.examples || []).join(' ; ')}`),
    'Pièges : ' + (l.pitfalls || []).join(' ; ')].join('\n').replace(/\*\*/g, '').slice(0, 3000);
}

/** Points faibles détectés sur ce chapitre (pour cibler la génération). */
export function weaknesses(chapterId) {
  const n = notion(chapterId);
  const top = Object.entries(n.errors || {}).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => `${k} (${v} erreur${v > 1 ? 's' : ''})`);
  const examples = reviewItems(chapterId).slice(0, 4).map((r) => r.exercise.question || r.exercise.statement || r.exercise.text).filter(Boolean);
  return { top, examples };
}

/**
 * Génère une nouvelle série avec l'IA et la met en réserve.
 * kind : 'exercises' | 'reading' | 'dictee' | 'targeted'
 */
export async function aiSeries(chapter, { count = 6, level, kind = 'exercises' } = {}) {
  level = level || adaptiveLevel(chapter.id);
  const w = weaknesses(chapter.id);
  const data = await callApi({
    mode: kind === 'reading' || chapter.id === 'lecture' ? 'reading' : kind === 'dictee' || chapter.id === 'dictees' ? 'dictee' : 'exercises',
    subject: chapter.subjectName || 'Français',
    chapter: { title: chapter.title, summary: chapter.summary || '', lesson: lessonText(chapter) },
    level,
    count,
    focus: kind === 'targeted' ? w : null,
    avoid: poolGet(chapter.id).slice(0, 15).map((e) => (e.question || e.statement || e.text || '').slice(0, 120)),
  });
  const list = (data.exercises || []).map(validateExercise).filter(Boolean);
  if (!list.length) throw new Error('L’IA n’a pas produit d’exercice valide. Réessaie !');
  poolAdd(chapter.id, list);
  list.forEach((e) => remember(signature(e)));
  return list;
}

/** Fait corriger une rédaction par l'IA (retour bienveillant). */
export async function aiRedaction({ topic, text }) {
  const data = await callApi({ mode: 'redaction', topic, text }, 120000);
  if (!data.feedback || !data.feedback.encouragement) throw new Error('La correction n’a pas pu être générée. Réessaie.');
  return data.feedback;
}

/** Crée un module complet (leçon + exercices) sur un sujet demandé. */
export async function aiModule({ subject, request, level = 2 }) {
  const data = await callApi({ mode: 'module', subject, request, level, count: 8 }, 240000);
  const m = data.module;
  const exercises = (m?.exercises || []).map(validateExercise).filter(Boolean);
  if (!m || !m.lesson || exercises.length < 3) throw new Error('Le module généré est incomplet. Reformule ta demande et réessaie.');
  return {
    id: 'perso-' + Date.now().toString(36),
    custom: true,
    subject: 'perso',
    subjectName: subject,
    domain: 'Mes modules',
    title: m.title,
    emoji: m.emoji || '✨',
    color: '#f39c12',
    summary: m.summary || request,
    request,
    lesson: m.lesson,
    exercises,
    generators: [],
  };
}
