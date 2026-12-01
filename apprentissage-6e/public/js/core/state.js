// Progression de l'élève : sauvegarde locale (localStorage), XP, série de jours, maîtrise, erreurs à revoir.
// v2 : migrations de schéma, cache protégé (copie de secours quotidienne + récupération automatique),
// badges dédupliqués, import validé strictement, révisions espacées des erreurs (Leitner), défi du jour.
import { todayKey, daysBetween, signature, isoWeek, addDays } from './utils.js';
import { missionOfWeek, MISSION_REWARD } from './missions.js';
import { XP, DAILY_GOAL, newBadges, levelInfo, BADGES } from './gamification.js';

const KEY = 'app6e.progression.v1'; // nom de clé historique conservé (le numéro de schéma est DANS les données)
const BACKUP_KEY = KEY + '.bak';
const POOL_KEY = 'app6e.pool.v1';
export const SCHEMA_VERSION = 2;
const MAX_REVIEW = 40;
const MAX_POOL_PER_CHAPTER = 80;
const MAX_IMPORT_BYTES = 5 * 1024 * 1024;
// Empreinte SHA-256 du code parent par défaut (le code lui-même n'est jamais écrit dans le code source).
export const DEFAULT_PIN_HASH = '7786ced4168f1fba3fa61cd98d1f7f0fb161c03dd4f17b443cf7e579f1285018';
// Intervalles des révisions espacées des chapitres (en jours).
const SRS_STEPS = [1, 3, 7, 14, 30, 60];
// Boîtes de Leitner des exercices ratés : 1 → revu le lendemain, 2 → dans 3 jours, réussi en boîte 2 → maîtrisé.
const REVIEW_STEPS = { 1: 1, 2: 3 };
export const DAILY_CHALLENGE = { seconds: 60, rewardScore: 5, reward: 15 };

// --- Stockage tolérant : si localStorage est indisponible (navigation privée…), on garde en mémoire. ---
const memory = {};
let storageError = null;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return memory[k] ?? null; } },
  set(k, v) {
    try { localStorage.setItem(k, v); return true; } catch (e) {
      if (typeof localStorage === 'undefined') { memory[k] = v; return true; }
      storageError = e?.name || 'Erreur de stockage';
      return false;
    }
  },
  del(k) { try { localStorage.removeItem(k); } catch { delete memory[k]; } },
};
export const storageHealth = () => ({ error: storageError, hasBackup: !!store.get(BACKUP_KEY) });

/** JSON.parse sans clés dangereuses (pollution de prototype). */
export const safeParse = (text) => JSON.parse(text, (k, v) => (k === '__proto__' || k === 'constructor' || k === 'prototype' ? undefined : v));

function defaults() {
  return {
    version: SCHEMA_VERSION,
    profile: { name: '', avatar: '🦊', createdAt: todayKey(), jersey: 'bleu', club: '' },
    xp: 0,
    streak: { count: 0, best: 0, last: null },
    daily: { date: todayKey(), xp: 0, goalReached: false },
    notions: {}, // chapterId -> { attempts, correct, mastery, lastSeen, errors: {notion: n}, srs? }
    review: [], // exercices ratés : { sig, chapterId, exercise, date, box, due, fails }
    badges: [],
    customChapters: [], // modules générés par l'IA
    stats: { answered: 0, correct: 0, secondTry: 0, perfectSeries: 0, series: 0, reviewFixed: 0, perfectDictees: 0, dailyGoals: 0 },
    history: [], // { date, chapterId, score, total, xp }
    records: {}, // chapterId -> meilleur score au défi chronométré
    log: {}, // date -> { answered, correct, ms, xp, subjects: {matière: n} } (rapport parents)
    week: null, // { id, missionId, progress, done, days: [] } (mission de la semaine)
    diplomas: [], // brevets obtenus
    redactions: [], // rédactions corrigées
    flash: {}, // id de fiche -> boîte de Leitner (1 à 5)
    vacances: { done: [] }, // jours du cahier de vacances terminés
    challenge: { date: null, best: 0, plays: 0, rewarded: false, history: {} }, // défi du jour
    settings: { tts: true, aiDefault: false, readAloud: false, pinHash: DEFAULT_PIN_HASH },
  };
}

// --- Migrations de schéma ----------------------------------------------------------------
// Chaque migration transforme la version N en N+1. On ne modifie JAMAIS une migration publiée :
// on en ajoute une nouvelle. Les données importées passent par le même chemin.
const MIGRATIONS = {
  1: (s) => ({
    ...s,
    version: 2,
    // Leitner des erreurs : chaque exercice raté reçoit une boîte et une date de révision.
    review: (Array.isArray(s.review) ? s.review : []).map((r) => ({ box: 1, due: r?.date || todayKey(), fails: 1, ...r })),
    challenge: { date: null, best: 0, plays: 0, rewarded: false, history: {} },
  }),
};
export function migrate(raw) {
  let s = raw;
  let v = Number(s?.version) || 1;
  if (v > SCHEMA_VERSION) throw new Error('Ces données viennent d’une version plus récente de l’application.');
  while (v < SCHEMA_VERSION) { s = MIGRATIONS[v](s); v = s.version; }
  return s;
}

// --- Normalisation : types, bornes, dédoublonnage (chargement ET import) ---------------
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const num = (v, d = 0, min = 0, max = 1e9) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : d);
const str = (v, max, d = '') => (typeof v === 'string' ? v.slice(0, max) : d);
const arr = (v, max) => (Array.isArray(v) ? v.slice(0, max) : []);
const dateKey = (v) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);
const BADGE_IDS = new Set(BADGES.map((b) => b.id));

export function normalizeState(raw) {
  const d = defaults();
  if (!isObj(raw)) return d;
  const s = { ...d, ...raw };
  s.version = SCHEMA_VERSION;
  s.profile = { ...d.profile, ...(isObj(raw.profile) ? raw.profile : {}) };
  s.profile.name = str(s.profile.name, 20);
  s.profile.avatar = str(s.profile.avatar, 8, '🦊');
  s.profile.club = str(s.profile.club, 30);
  s.profile.jersey = str(s.profile.jersey, 20, 'bleu');
  s.xp = Math.round(num(raw.xp, 0, 0, 1e8));
  s.streak = { count: num(raw.streak?.count, 0, 0, 1e5), best: num(raw.streak?.best, 0, 0, 1e5), last: dateKey(raw.streak?.last) };
  s.daily = { date: dateKey(raw.daily?.date) || todayKey(), xp: num(raw.daily?.xp, 0, 0, 1e6), goalReached: !!raw.daily?.goalReached };
  s.stats = { ...d.stats };
  if (isObj(raw.stats)) for (const [k, v] of Object.entries(raw.stats)) if (/^[a-zA-Z]{1,30}$/.test(k)) s.stats[k] = num(v, 0, 0, 1e8);
  s.notions = {};
  if (isObj(raw.notions)) {
    for (const [id, n] of Object.entries(raw.notions).slice(0, 500)) {
      if (!isObj(n) || !/^[\w-]{1,60}$/.test(id)) continue;
      const errors = {};
      if (isObj(n.errors)) for (const [k, v] of Object.entries(n.errors).slice(0, 50)) errors[str(k, 120)] = num(v, 0, 0, 1e6);
      s.notions[id] = {
        attempts: num(n.attempts, 0, 0, 1e7), correct: num(n.correct, 0, 0, 1e7), mastery: num(n.mastery, 0, 0, 100),
        lastSeen: dateKey(n.lastSeen), errors,
        ...(isObj(n.srs) ? { srs: { step: num(n.srs.step, 0, -1, SRS_STEPS.length - 1), due: dateKey(n.srs.due) || todayKey() } } : {}),
      };
    }
  }
  // Badges : dédupliqués et limités aux badges connus.
  s.badges = [...new Set(arr(raw.badges, 200).filter((b) => BADGE_IDS.has(b)))];
  const seen = new Set();
  s.review = arr(raw.review, MAX_REVIEW).filter((r) => isObj(r) && isObj(r.exercise) && typeof r.sig === 'string' && !seen.has(r.sig) && seen.add(r.sig))
    .map((r) => ({ sig: str(r.sig, 20), chapterId: str(r.chapterId, 60), exercise: r.exercise, date: dateKey(r.date) || todayKey(), box: num(r.box, 1, 1, 2), due: dateKey(r.due) || todayKey(), fails: num(r.fails, 1, 1, 1e4) }));
  s.history = arr(raw.history, 200).filter(isObj).map((h) => ({ date: dateKey(h.date) || todayKey(), chapterId: str(h.chapterId, 60), score: num(h.score, 0, 0, 1e4), total: num(h.total, 0, 0, 1e4), xp: num(h.xp, 0, 0, 1e5) }));
  s.records = {};
  if (isObj(raw.records)) for (const [k, v] of Object.entries(raw.records).slice(0, 300)) s.records[str(k, 80)] = num(v, 0, 0, 1e5);
  s.log = {};
  if (isObj(raw.log)) {
    for (const [k, v] of Object.entries(raw.log).sort().slice(-90)) {
      if (!dateKey(k) || !isObj(v)) continue;
      const subjects = {};
      if (isObj(v.subjects)) for (const [sk, sv] of Object.entries(v.subjects).slice(0, 20)) subjects[str(sk, 30)] = num(sv, 0, 0, 1e6);
      s.log[k] = { answered: num(v.answered, 0, 0, 1e6), correct: num(v.correct, 0, 0, 1e6), ms: num(v.ms, 0, 0, 864e5), xp: num(v.xp, 0, 0, 1e6), subjects };
    }
  }
  s.diplomas = arr(raw.diplomas, 200).filter(isObj);
  s.redactions = arr(raw.redactions, 30).filter(isObj);
  s.customChapters = arr(raw.customChapters, 50).filter((c) => isObj(c) && typeof c.id === 'string' && Array.isArray(c.exercises));
  s.flash = isObj(raw.flash) ? Object.fromEntries(Object.entries(raw.flash).slice(0, 2000).map(([k, v]) => [str(k, 120), num(v, 1, 1, 5)])) : {};
  s.vacances = { done: [...new Set(arr(raw.vacances?.done, 60).filter((n) => Number.isInteger(n) && n >= 1 && n <= 60))] };
  const ch = isObj(raw.challenge) ? raw.challenge : {};
  s.challenge = { date: dateKey(ch.date), best: num(ch.best, 0, 0, 1e4), plays: num(ch.plays, 0, 0, 1e4), rewarded: !!ch.rewarded, history: {} };
  if (isObj(ch.history)) for (const [k, v] of Object.entries(ch.history).sort().slice(-60)) if (dateKey(k)) s.challenge.history[k] = num(v, 0, 0, 1e4);
  s.week = isObj(raw.week) ? raw.week : null;
  s.settings = { ...d.settings, ...(isObj(raw.settings) ? raw.settings : {}) };
  if (typeof s.settings.pinHash !== 'string' || !/^[0-9a-f]{64}$/.test(s.settings.pinHash)) s.settings.pinHash = DEFAULT_PIN_HASH;
  return s;
}

// --- Chargement protégé -----------------------------------------------------------------
let recoveredFromBackup = false;
let needsPersist = false;
let state = load();
export const wasRecovered = () => recoveredFromBackup;
// Données migrées ou restaurées : on les réécrit tout de suite, et on crée la première copie de secours.
if (needsPersist || recoveredFromBackup || (state.profile.name && !store.get(BACKUP_KEY))) {
  const text = JSON.stringify(state);
  if (store.set(KEY, text)) store.set(BACKUP_KEY, text);
}

function readSaved(key) {
  const text = store.get(key);
  if (!text) return null;
  const raw = safeParse(text);
  if (!isObj(raw) || !isObj(raw.profile)) throw new Error('structure invalide');
  if ((Number(raw.version) || 1) < SCHEMA_VERSION) needsPersist = true;
  return normalizeState(migrate(raw));
}
function load() {
  try {
    const s = readSaved(KEY);
    if (s) return s;
  } catch { /* données principales corrompues : on tente la copie de secours */ }
  try {
    const b = readSaved(BACKUP_KEY);
    if (b) { recoveredFromBackup = true; return b; }
  } catch { /* copie de secours illisible aussi */ }
  return defaults();
}

const saveHooks = new Set();
/** Appelé après chaque sauvegarde (synchronisation avec l'application parents). */
export function onSave(fn) { saveHooks.add(fn); return () => saveHooks.delete(fn); }
let lastBackupDay = null;
export function save() {
  const text = JSON.stringify(state);
  let ok = store.set(KEY, text);
  if (!ok) {
    // Stockage plein : on libère la réserve d'exercices IA (re-générable), puis on réessaie.
    store.del(POOL_KEY);
    ok = store.set(KEY, text);
    if (ok) storageError = null;
    else emit({ type: 'storage-error' });
  }
  // Copie de secours une fois par jour (dernier état sain connu).
  const t = todayKey();
  if (ok && lastBackupDay !== t) { if (store.set(BACKUP_KEY, text)) lastBackupDay = t; }
  saveHooks.forEach((fn) => { try { fn(state); } catch { /* la synchro ne doit jamais bloquer l'appli */ } });
  return ok;
}
export const getState = () => state;

const listeners = new Set();
export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function emit(event) { listeners.forEach((fn) => { try { fn(state, event); } catch { /* un abonné défaillant n'arrête pas les autres */ } }); }

export function setProfile(p) { state.profile = { ...state.profile, ...p }; save(); emit({ type: 'profile' }); }
export function setSetting(k, v) { state.settings[k] = v; save(); }

function rollDaily() {
  const t = todayKey();
  if (state.daily.date !== t) state.daily = { date: t, xp: 0, goalReached: false };
}

/** Met à jour la série de jours consécutifs (appelé à chaque activité). */
function touchStreak() {
  const t = todayKey();
  const s = state.streak;
  if (s.last === t) return;
  s.count = s.last && daysBetween(s.last, t) === 1 ? s.count + 1 : 1;
  s.best = Math.max(s.best, s.count);
  s.last = t;
}

/** Série « vivante » : affichée à 0 si l'élève a manqué plus d'un jour. */
export function currentStreak() {
  const s = state.streak;
  if (!s.last) return 0;
  return daysBetween(s.last, todayKey()) <= 1 ? s.count : 0;
}

/** Incrémente un compteur de statistiques (tirs au but parfaits, matchs gagnés…). */
export function bumpStat(k) { state.stats[k] = (state.stats[k] || 0) + 1; save(); }

export const record = (chapterId) => (state.records || {})[chapterId] || 0;

export function notion(chapterId) {
  return state.notions[chapterId] || { attempts: 0, correct: 0, mastery: 0, lastSeen: null, errors: {} };
}

function addXp(n) {
  const before = levelInfo(state.xp).level;
  state.xp += n;
  rollDaily();
  state.daily.xp += n;
  const events = [];
  if (!state.daily.goalReached && state.daily.xp >= DAILY_GOAL) {
    state.daily.goalReached = true;
    state.stats.dailyGoals++;
    events.push({ type: 'daily-goal' });
  }
  const after = levelInfo(state.xp).level;
  if (after > before) events.push({ type: 'level-up', level: after });
  return events;
}

/** Ajoute des badges SANS doublon (un badge n'est jamais attribué deux fois). Renvoie les nouveaux. */
export function addBadges(list) {
  const have = new Set(state.badges);
  const fresh = [];
  for (const b of list) {
    const id = typeof b === 'string' ? b : b?.id;
    if (!id || have.has(id) || !BADGE_IDS.has(id)) continue;
    have.add(id);
    state.badges.push(id);
    fresh.push(typeof b === 'string' ? BADGES.find((x) => x.id === b) : b);
  }
  return fresh;
}
const awardBadges = () => addBadges(newBadges(state));

// --- Erreurs à revoir : boîtes de Leitner ------------------------------------------------
function scheduleReviewFail(sig, chapterId, exercise) {
  const t = todayKey();
  const it = state.review.find((r) => r.sig === sig);
  if (it) { it.box = 1; it.fails = (it.fails || 1) + 1; it.due = addDays(t, REVIEW_STEPS[1]); return; }
  state.review.unshift({ sig, chapterId, exercise, date: t, box: 1, due: addDays(t, REVIEW_STEPS[1]), fails: 1 });
  state.review = state.review.slice(0, MAX_REVIEW);
}
/** Réussite en révision : boîte suivante, ou exercice maîtrisé (retiré) après la boîte 2. Renvoie true si maîtrisé. */
function scheduleReviewSuccess(sig) {
  const it = state.review.find((r) => r.sig === sig);
  if (!it) return false;
  if ((it.box || 1) >= 2) {
    state.review = state.review.filter((r) => r.sig !== sig);
    return true;
  }
  it.box = 2;
  it.due = addDays(todayKey(), REVIEW_STEPS[2]);
  return false;
}

/**
 * Enregistre une réponse.
 * @param {object} p { chapterId, exercise, attempt (1|2), correct, score, combo, fromReview }
 * @returns {{xp:number, events:object[]}}
 */
export function recordAnswer({ chapterId, exercise, attempt, correct, score, combo = 0, fromReview = false, ms = 0, subject = '' }) {
  touchStreak();
  logActivity({ answered: 1, correct: correct ? 1 : 0, ms: Math.min(ms, 180000), subject });
  trackMission({ kind: 'day' });
  trackMission({ kind: 'answer', subject, correct });
  const n = { ...notion(chapterId) };
  n.errors = { ...n.errors };
  n.attempts++;
  if (correct) n.correct++;
  // Maîtrise : moyenne glissante (les réponses récentes comptent plus). Au 2e essai, crédit partiel.
  const value = correct ? (attempt === 1 ? 100 : 60) : Math.round(score * 40);
  n.mastery = Math.round(n.mastery + (value - n.mastery) * 0.2);
  n.lastSeen = todayKey();
  if (!correct && exercise.notion) n.errors[exercise.notion] = (n.errors[exercise.notion] || 0) + 1;
  state.notions[chapterId] = n;

  state.stats.answered++;
  if (correct) state.stats.correct++;
  if (correct && attempt === 2) state.stats.secondTry++;
  if (exercise.type === 'dictee' && correct && attempt === 1) state.stats.perfectDictees++;

  let xp = correct ? (attempt === 1 ? XP.firstTry : XP.secondTry) : XP.effort;
  if (correct && combo > 0 && combo % 3 === 0) xp += XP.streakBonus;

  const sig = signature(exercise);
  if (!correct) scheduleReviewFail(sig, chapterId, exercise);
  else if (fromReview && scheduleReviewSuccess(sig)) { state.stats.reviewFixed++; trackMission({ kind: 'review-fix' }); }

  const events = addXp(xp);
  logActivity({ xp });
  save();
  emit({ type: 'answer' });
  return { xp, events };
}

// --- Journal quotidien (rapport parents) --------------------------------------------------
function logActivity({ answered = 0, correct = 0, ms = 0, xp = 0, subject = '' }) {
  const t = todayKey();
  const d = state.log[t] || (state.log[t] = { answered: 0, correct: 0, ms: 0, xp: 0, subjects: {} });
  d.answered += answered; d.correct += correct; d.ms += ms; d.xp += xp;
  if (subject && answered) d.subjects[subject] = (d.subjects[subject] || 0) + answered;
  // On garde 90 jours d'historique.
  const keys = Object.keys(state.log).sort();
  while (keys.length > 90) delete state.log[keys.shift()];
}
export const activityLog = () => state.log;

// --- Mission de la semaine ----------------------------------------------------------------
function currentWeek() {
  const id = isoWeek();
  if (!state.week || state.week.id !== id) state.week = { id, missionId: missionOfWeek(id).id, progress: 0, done: false, days: [] };
  return state.week;
}
export function weekMission() {
  const w = currentWeek();
  return { ...w, mission: missionOfWeek(w.id) };
}
/** Fait avancer la mission de la semaine ; renvoie true si elle vient d'être terminée. */
export function trackMission(event) {
  const w = currentWeek();
  if (w.done) return false;
  const m = missionOfWeek(w.id);
  if (event.kind === 'day') {
    const t = todayKey();
    if (w.days.includes(t)) return false;
    w.days.push(t);
  }
  if (!m.match(event)) return false;
  w.progress = Math.min(m.target, w.progress + 1);
  if (w.progress >= m.target) {
    w.done = true;
    state.stats.missionsDone = (state.stats.missionsDone || 0) + 1;
    addXp(MISSION_REWARD);
    save();
    emit({ type: 'mission-done', mission: m });
    return true;
  }
  save();
  return false;
}

// --- Révisions espacées -------------------------------------------------------------------
/** Après une série : on espace (réussite), on garde (moyen) ou on rapproche (difficile) la prochaine révision. */
export function updateSrs(chapterId, ratio) {
  const n = state.notions[chapterId];
  if (!n) return;
  const cur = n.srs || { step: -1 };
  const step = ratio >= 0.8 ? Math.min(SRS_STEPS.length - 1, cur.step + 1) : ratio >= 0.5 ? Math.max(0, cur.step) : 0;
  n.srs = { step, due: addDays(todayKey(), SRS_STEPS[step]) };
  save();
}
/** Chapitres à réviser aujourd'hui (les plus en retard d'abord). */
export function dueChapterIds() {
  const t = todayKey();
  return Object.entries(state.notions)
    .filter(([, n]) => n.srs && n.srs.due <= t)
    .sort((a, b) => (a[1].srs.due < b[1].srs.due ? -1 : 1))
    .map(([id]) => id);
}
/**
 * Erreurs à revoir aujourd'hui, ciblant les erreurs FRÉQUENTES : priorité aux notions les plus souvent
 * ratées (compteur d'erreurs du chapitre), puis aux exercices ratés plusieurs fois, puis aux plus en retard.
 */
export function dueReviewItems(chapterId = null, day = todayKey()) {
  const weight = (r) => (state.notions[r.chapterId]?.errors?.[r.exercise?.notion] || 0) * 10 + (r.fails || 1) * 3;
  return state.review
    .filter((r) => (!chapterId || r.chapterId === chapterId) && (r.due || day) <= day)
    .sort((a, b) => weight(b) - weight(a) || ((a.due || '') < (b.due || '') ? -1 : 1));
}
/** Notions les plus souvent ratées (tous chapitres) : [{ chapterId, notion, count }]. */
export function frequentErrors(limit = 5) {
  const out = [];
  for (const [chapterId, n] of Object.entries(state.notions)) for (const [notion, count] of Object.entries(n.errors || {})) out.push({ chapterId, notion, count });
  return out.sort((a, b) => b.count - a.count).slice(0, limit);
}

// --- Défi du jour (60 s, mêmes questions pour la journée) --------------------------------
export function dailyChallenge(day = todayKey()) {
  const c = state.challenge || {};
  return c.date === day ? { ...c } : { date: day, best: 0, plays: 0, rewarded: false, history: c.history || {} };
}
/** Enregistre un essai du défi du jour : récompense une seule fois par jour si le score atteint le seuil. */
export function recordDailyChallenge(score, day = todayKey()) {
  const c = dailyChallenge(day);
  c.plays++;
  const isRecord = score > c.best;
  c.best = Math.max(c.best, score);
  c.history = { ...(c.history || {}), [day]: c.best };
  const keys = Object.keys(c.history).sort();
  while (keys.length > 60) delete c.history[keys.shift()];
  let events = [];
  let rewarded = false;
  if (!c.rewarded && score >= DAILY_CHALLENGE.rewardScore) {
    c.rewarded = true; rewarded = true;
    touchStreak();
    events = addXp(DAILY_CHALLENGE.reward);
    logActivity({ xp: DAILY_CHALLENGE.reward });
  }
  state.challenge = c;
  state.stats.dailyChallenges = (state.stats.dailyChallenges || 0) + 1;
  const badges = awardBadges();
  save();
  emit({ type: 'challenge' });
  return { best: c.best, isRecord, rewarded, events, badges };
}

// --- Jeux, fiches, cahier de vacances ---------------------------------------------------------
/** Récompense d'un mini-jeu : points, série de jours, journal, record éventuel. */
export function rewardGame({ game, xp = 10, score = null }) {
  touchStreak();
  trackMission({ kind: 'day' });
  state.stats.games = (state.stats.games || 0) + 1;
  let isRecord = false;
  if (score !== null) {
    const k = 'jeu:' + game;
    const prev = state.records[k] || 0;
    if (score > prev) { state.records[k] = score; isRecord = prev > 0 || score > 0; }
  }
  const events = addXp(xp);
  logActivity({ xp });
  const badges = awardBadges();
  save();
  emit({ type: 'game' });
  return { events, badges, isRecord, best: state.records['jeu:' + game] || 0 };
}
export const flashBox = (id) => state.flash[id] || 1;
export function flashAnswer(id, known) {
  state.flash[id] = known ? Math.min(5, flashBox(id) + 1) : 1;
  save();
}
export function markVacationDay(n) {
  if (!state.vacances.done.includes(n)) state.vacances.done.push(n);
  save();
}

// --- Brevets et rédactions ------------------------------------------------------------------
export function addDiploma(d) {
  state.diplomas.unshift({ ...d, date: todayKey() });
  state.diplomas = state.diplomas.slice(0, 200);
  trackMission({ kind: 'brevet' });
  save();
  return 0;
}
export function addRedaction(r) {
  state.redactions.unshift({ ...r, date: todayKey() });
  state.redactions = state.redactions.slice(0, 30);
  state.stats.redactions = (state.stats.redactions || 0) + 1;
  touchStreak();
  trackMission({ kind: 'day' });
  trackMission({ kind: 'redaction' });
  const events = addXp(20);
  logActivity({ xp: 20 });
  save();
  return events;
}

/** Fin de série : bonus, historique, badges. */
export function finishSeries({ chapterId, score, total, timed = false, recordKey, subject = '', mode = 'series' }) {
  const rk = recordKey || chapterId;
  state.stats.series++;
  let bonus = 0;
  let isRecord = false;
  if (timed) {
    state.records = state.records || {};
    const prev = state.records[rk] || 0;
    if (score > prev) { state.records[rk] = score; isRecord = prev > 0 || score > 0; }
    state.stats.bestChallenge = Math.max(state.stats.bestChallenge || 0, score);
  } else if (total > 0 && score === total) { state.stats.perfectSeries++; bonus = XP.perfectSeries; }
  if (!timed && mode === 'series') trackMission({ kind: 'series', subject, perfect: total > 0 && score === total });
  const events = bonus ? addXp(bonus) : [];
  state.history.unshift({ date: todayKey(), chapterId, score, total, xp: bonus });
  state.history = state.history.slice(0, 200);
  const badges = awardBadges();
  save();
  emit({ type: 'series' });
  return { bonus, events, badges, isRecord, best: (state.records || {})[rk] || 0 };
}

/** Vérifie les badges hors série (ex. création de module). */
export function checkBadges() {
  const badges = awardBadges();
  if (badges.length) save();
  return badges;
}

export function reviewItems(chapterId) {
  return chapterId ? state.review.filter((r) => r.chapterId === chapterId) : state.review;
}

// --- Modules personnalisés (générés par IA) ---------------------------------
export function addCustomChapter(ch) {
  state.customChapters = state.customChapters.filter((c) => c.id !== ch.id);
  state.customChapters.unshift(ch);
  save();
  emit({ type: 'custom' });
}
export function removeCustomChapter(id) {
  state.customChapters = state.customChapters.filter((c) => c.id !== id);
  delete state.notions[id];
  save();
  emit({ type: 'custom' });
}

// --- Réserve d'exercices IA (réutilisables hors ligne) ----------------------
function loadPool() { try { const p = safeParse(store.get(POOL_KEY) || '{}'); return isObj(p) ? p : {}; } catch { return {}; } }
export function poolGet(chapterId) { const l = loadPool()[chapterId]; return Array.isArray(l) ? l : []; }
export function poolAdd(chapterId, exercises) {
  const pool = loadPool();
  const cur = Array.isArray(pool[chapterId]) ? pool[chapterId] : [];
  const sigs = new Set(cur.map(signature));
  const added = exercises.filter((e) => !sigs.has(signature(e)));
  pool[chapterId] = [...added, ...cur].slice(0, MAX_POOL_PER_CHAPTER);
  store.set(POOL_KEY, JSON.stringify(pool));
  return added.length;
}
export function poolCount() { return Object.values(loadPool()).reduce((a, l) => a + (Array.isArray(l) ? l.length : 0), 0); }

// --- Export / import / réinitialisation (espace parent) ---------------------
export function exportData({ pool = true, pretty = true } = {}) {
  return JSON.stringify({ app: 'apprentissage-6e', schema: SCHEMA_VERSION, exportedAt: new Date().toISOString(), progression: state, pool: pool ? loadPool() : null }, null, pretty ? 2 : 0);
}

/**
 * Valide un fichier d'import AVANT de toucher aux données : taille, format, application, version de
 * schéma, structure ; puis migration + normalisation (bornes, dédoublonnage). Lève une erreur claire sinon.
 * @returns {{ progression: object, pool: object|null }}
 */
export function validateImport(json) {
  if (typeof json !== 'string' || json.length > MAX_IMPORT_BYTES) throw new Error('Fichier trop volumineux ou illisible.');
  let data;
  try { data = safeParse(json); } catch { throw new Error('Ce fichier n’est pas un JSON valide.'); }
  if (!isObj(data) || data.app !== 'apprentissage-6e') throw new Error('Fichier non reconnu (ce n’est pas une sauvegarde Mission 6e).');
  const p = data.progression;
  if (!isObj(p) || !isObj(p.profile)) throw new Error('Sauvegarde incomplète : progression absente.');
  const v = Number(p.version);
  if (!Number.isInteger(v) || v < 1) throw new Error('Version de sauvegarde inconnue.');
  if (v > SCHEMA_VERSION) throw new Error('Cette sauvegarde vient d’une version plus récente : mettez l’application à jour.');
  for (const k of ['notions', 'log', 'stats', 'records', 'flash']) if (p[k] !== undefined && !isObj(p[k])) throw new Error(`Sauvegarde invalide (« ${k} »).`);
  for (const k of ['review', 'badges', 'history', 'diplomas', 'redactions', 'customChapters']) if (p[k] !== undefined && !Array.isArray(p[k])) throw new Error(`Sauvegarde invalide (« ${k} »).`);
  const progression = normalizeState(migrate(p));
  const pool = isObj(data.pool) ? Object.fromEntries(Object.entries(data.pool).filter(([, l]) => Array.isArray(l)).map(([k, l]) => [k, l.slice(0, MAX_POOL_PER_CHAPTER)])) : null;
  return { progression, pool };
}
export function importData(json) {
  const { progression, pool } = validateImport(json);
  // Copie de secours de l'état actuel avant de le remplacer (annulation possible).
  store.set(BACKUP_KEY, JSON.stringify(state));
  state = progression;
  if (pool) store.set(POOL_KEY, JSON.stringify(pool));
  save();
  emit({ type: 'import' });
}
export function resetAll() {
  store.set(BACKUP_KEY, JSON.stringify(state)); // dernière chance de récupération
  store.del(KEY);
  store.del(POOL_KEY);
  state = defaults();
  emit({ type: 'reset' });
}
