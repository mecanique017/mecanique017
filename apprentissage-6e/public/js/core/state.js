// Progression de l'élève : sauvegarde locale (localStorage), XP, série de jours, maîtrise, erreurs à revoir.
import { todayKey, daysBetween, signature, isoWeek, addDays } from './utils.js';
import { missionOfWeek, MISSION_REWARD } from './missions.js';
import { XP, DAILY_GOAL, newBadges, levelInfo } from './gamification.js';

const KEY = 'app6e.progression.v1';
const POOL_KEY = 'app6e.pool.v1';
const MAX_REVIEW = 40;
const MAX_POOL_PER_CHAPTER = 80;
// Empreinte SHA-256 du code parent par défaut (le code lui-même n'est jamais écrit dans le code source).
export const DEFAULT_PIN_HASH = '7786ced4168f1fba3fa61cd98d1f7f0fb161c03dd4f17b443cf7e579f1285018';
// Intervalles des révisions espacées (en jours).
const SRS_STEPS = [1, 3, 7, 14, 30, 60];

// Stockage tolérant : si localStorage est indisponible (navigation privée…), on garde en mémoire.
const memory = {};
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return memory[k] ?? null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { memory[k] = v; } },
  del(k) { try { localStorage.removeItem(k); } catch { delete memory[k]; } },
};

function defaults() {
  return {
    version: 1,
    profile: { name: '', avatar: '🦊', createdAt: todayKey(), jersey: 'bleu', club: '' },
    xp: 0,
    streak: { count: 0, best: 0, last: null },
    daily: { date: todayKey(), xp: 0, goalReached: false },
    notions: {}, // chapterId -> { attempts, correct, mastery, lastSeen, errors: {notion: n} }
    review: [], // exercices ratés (copie) à revoir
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
    settings: { tts: true, aiDefault: false, readAloud: false, pinHash: DEFAULT_PIN_HASH },
  };
}

let state = load();

function load() {
  try {
    const raw = JSON.parse(store.get(KEY));
    if (raw && raw.version === 1) {
      const d = defaults();
      return { ...d, ...raw, flash: { ...(raw.flash || {}) }, vacances: { done: [], ...(raw.vacances || {}) }, records: { ...(raw.records || {}) }, log: { ...(raw.log || {}) }, diplomas: raw.diplomas || [], redactions: raw.redactions || [], stats: { ...d.stats, ...raw.stats }, settings: { ...d.settings, ...raw.settings }, profile: { ...d.profile, ...raw.profile } };
    }
  } catch { /* données corrompues : on repart de zéro */ }
  return defaults();
}

const saveHooks = new Set();
/** Appelé après chaque sauvegarde (synchronisation avec l'application parents). */
export function onSave(fn) { saveHooks.add(fn); return () => saveHooks.delete(fn); }
export function save() {
  store.set(KEY, JSON.stringify(state));
  saveHooks.forEach((fn) => { try { fn(state); } catch { /* la synchro ne doit jamais bloquer l'appli */ } });
}
export const getState = () => state;

const listeners = new Set();
export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function emit(event) { listeners.forEach((fn) => fn(state, event)); }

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
  if (!correct) {
    if (!state.review.some((r) => r.sig === sig)) {
      state.review.unshift({ sig, chapterId, exercise, date: todayKey() });
      state.review = state.review.slice(0, MAX_REVIEW);
    }
  } else if (fromReview) {
    const before = state.review.length;
    state.review = state.review.filter((r) => r.sig !== sig);
    if (state.review.length < before) { state.stats.reviewFixed++; trackMission({ kind: 'review-fix' }); }
  }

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
  const badges = newBadges(state);
  state.badges.push(...badges.map((b) => b.id));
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
  const badges = newBadges(state);
  state.badges.push(...badges.map((b) => b.id));
  save();
  emit({ type: 'series' });
  return { bonus, events, badges, isRecord, best: (state.records || {})[rk] || 0 };
}

/** Vérifie les badges hors série (ex. création de module). */
export function checkBadges() {
  const badges = newBadges(state);
  if (badges.length) { state.badges.push(...badges.map((b) => b.id)); save(); }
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
function loadPool() { try { return JSON.parse(store.get(POOL_KEY)) || {}; } catch { return {}; } }
export function poolGet(chapterId) { return loadPool()[chapterId] || []; }
export function poolAdd(chapterId, exercises) {
  const pool = loadPool();
  const cur = pool[chapterId] || [];
  const sigs = new Set(cur.map(signature));
  const added = exercises.filter((e) => !sigs.has(signature(e)));
  pool[chapterId] = [...added, ...cur].slice(0, MAX_POOL_PER_CHAPTER);
  store.set(POOL_KEY, JSON.stringify(pool));
  return added.length;
}
export function poolCount() { return Object.values(loadPool()).reduce((a, l) => a + l.length, 0); }

// --- Export / import / réinitialisation (espace parent) ---------------------
export function exportData() {
  return JSON.stringify({ app: 'apprentissage-6e', exportedAt: new Date().toISOString(), progression: state, pool: loadPool() }, null, 2);
}
export function importData(json) {
  const data = JSON.parse(json);
  if (data?.app !== 'apprentissage-6e' || data.progression?.version !== 1) throw new Error('Fichier non reconnu.');
  store.set(KEY, JSON.stringify(data.progression));
  if (data.pool) store.set(POOL_KEY, JSON.stringify(data.pool));
  state = load();
  emit({ type: 'import' });
}
export function resetAll() {
  store.del(KEY);
  store.del(POOL_KEY);
  state = defaults();
  emit({ type: 'reset' });
}
