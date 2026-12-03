// Lien avec l'application « CAP Études · Parents ».
// L'appli de l'enfant envoie un RÉSUMÉ de sa progression vers une petite base Supabase, sous un code famille
// secret (20 caractères aléatoires, ~100 bits). Les parents lisent ce résumé depuis leur propre téléphone.
// - Le code n'est jamais stocké en clair côté serveur (empreinte SHA-256 uniquement).
// - Aucun compte, aucune adresse e-mail : seul le code donne accès aux données.
// - Hors ligne : l'appli fonctionne normalement, l'envoi reprend dès que le réseau revient.
import { getState, onSave, notion, weekMission, dueChapterIds, currentStreak } from './state.js';
import { allChapters, weaknesses } from './generator.js';
import { levelInfo, DAILY_GOAL, BADGES } from './gamification.js';
import { dailyGoalStatus } from './daily-goal.js';
import { SUBJECTS } from '../content/index.js';
import { todayKey, addDays } from './utils.js';
import { rpc, prettyCode, linkUrl } from './family-api.js';

const KEY = 'app6e.family.v1';
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // sans 0/O, 1/I/L : facile à recopier
const MIN_INTERVAL = 15000; // pas plus d'un envoi toutes les 15 s
const DEBOUNCE = 4000;
const MAX_BACKOFF = 10 * 60 * 1000; // réessai au plus tard toutes les 10 min en cas d'échec

const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* stockage indisponible */ } };

export const familyLink = () => read();
export const isLinked = () => !!read().code;
export { prettyCode, linkUrl };

/** Identifiant stable de CET appareil (Safari, appli installée, tablette… ont chacun le leur). */
export function deviceId() {
  const f = read();
  if (f.deviceId) return f.deviceId;
  const id = 'd' + Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, '0')).join('');
  write({ ...f, deviceId: id });
  return id;
}
/** Délai avant le prochain essai après n échecs : exponentiel (5 s, 10 s, 20 s…), plafonné, avec aléa. */
export function backoffDelay(failures, rand = Math.random) {
  const base = Math.min(MAX_BACKOFF, 5000 * 2 ** Math.max(0, failures - 1));
  return Math.round(base * (0.8 + 0.4 * rand()));
}

export function newCode(rand = (n) => crypto.getRandomValues(new Uint32Array(n))) {
  return Array.from(rand(20), (x) => ALPHABET[x % ALPHABET.length]).join('');
}

/** Où tourne l'appli : sur iPhone, Safari et l'appli installée (écran d'accueil) ont des données SÉPARÉES. */
export function deviceInfo() {
  try {
    const standalone = !!(navigator.standalone || window.matchMedia?.('(display-mode: standalone)').matches);
    const ua = navigator.userAgent || '';
    const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    return { standalone, ios, kind: /iPad/.test(ua) ? 'iPad' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : 'ordinateur' };
  } catch { return { standalone: false, ios: false, kind: '?' }; }
}

// ---------------------------------------------------------------------------------------------
/** Résumé envoyé aux parents (pas de clé API, pas de réglages, pas de code parent). */
export function buildSnapshot(state = getState()) {
  const lv = levelInfo(state.xp);
  const t = todayKey();
  const log = {};
  for (let i = 29; i >= 0; i--) { const d = addDays(t, -i); if (state.log[d]) log[d] = state.log[d]; }
  const chapters = allChapters().map((c) => {
    const n = notion(c.id);
    return {
      id: c.id, title: c.title, emoji: c.emoji, subject: c.subject, attempts: n.attempts, correct: n.correct, mastery: Math.round(n.mastery || 0),
      lastSeen: n.lastSeen || null, due: n.srs?.due || null, weak: n.attempts ? weaknesses(c.id).top.slice(0, 2) : [],
    };
  });
  const titles = Object.fromEntries(chapters.map((c) => [c.id, `${c.emoji} ${c.title}`]));
  const wm = weekMission();
  const lastLog = Object.keys(state.log).sort().pop() || null;
  return {
    v: 2,
    deviceId: read().deviceId || 'inconnu',
    seq: read().seq || 0,
    sentAt: new Date().toISOString(),
    lastActive: read().lastActive || null,
    profile: { name: state.profile.name || 'Mon enfant', avatar: state.profile.avatar, grade: state.profile.grade || '6e' },
    coins: state.coins || 0,
    freezes: state.streak.freezes || 0,
    xp: state.xp,
    level: { n: lv.level, title: lv.title, progress: Math.round(lv.progress * 100) },
    streak: { current: currentStreak(), best: state.streak.best },
    daily: state.daily.date === t ? (() => { const g = dailyGoalStatus(state.daily, DAILY_GOAL); return { xp: state.daily.xp, goal: DAILY_GOAL, reached: g.reached, below8: g.failing.map((f) => ({ subject: f.id, note: f.note })).slice(0, 12) }; })() : { xp: 0, goal: DAILY_GOAL, reached: false },
    stats: state.stats,
    log, lastLogDay: lastLog,
    subjects: SUBJECTS.map((s) => ({ id: s.id, name: s.name, emoji: s.emoji })),
    chapters: chapters.filter((c) => c.attempts > 0 || !c.id.startsWith('ia-')),
    history: state.history.slice(0, 20).map((h) => ({ ...h, title: titles[h.chapterId] || (h.chapterId?.startsWith('__') ? '🔁 Révision' : h.chapterId) })),
    review: state.review.length,
    due: dueChapterIds().map((id) => titles[id]).filter(Boolean),
    mission: { emoji: wm.mission.emoji, text: wm.mission.text, progress: wm.progress, target: wm.mission.target, done: wm.done },
    badges: state.badges.map((id) => BADGES.find((b) => b.id === id)).filter(Boolean).map((b) => ({ emoji: b.emoji, name: b.name })),
    diplomas: state.diplomas.slice(0, 30).map((d) => ({ title: d.title, subject: d.subject, mention: d.mention, score: d.score, total: d.total, date: d.date })),
    redactions: state.redactions.slice(0, 10).map((r) => ({
      date: r.date, topic: String(r.topic || '').slice(0, 200), text: String(r.text || '').slice(0, 2000),
      encouragement: r.feedback?.encouragement || '', conseil: r.feedback?.conseil || '',
    })),
    vacances: state.vacances?.done?.length || 0,
    readMessages: read().read || [],
    device: deviceInfo(),
  };
}

// ---------------------------------------------------------------------------------------------
let timer = null;
let lastPush = 0;
let pushing = null;
const listeners = new Set();
/** Abonnement aux nouveaux messages des parents. */
export function onMessages(fn) { listeners.add(fn); return () => listeners.delete(fn); }

export function unreadMessages() {
  const f = read();
  return (f.messages || []).filter((m) => !(f.read || []).includes(m.id));
}
export function markRead(id) {
  const f = read();
  f.read = [...new Set([...(f.read || []), id])].slice(-50);
  write(f);
  schedulePush(500);
}

/**
 * Envoie le résumé maintenant (renvoie les messages des parents, ou null en cas d'échec).
 * File d'attente persistante : l'état « à envoyer » (pending) est enregistré sur l'appareil ; en cas
 * d'échec (hors ligne, serveur indisponible), un réessai est planifié avec un délai croissant, et
 * reprend au retour du réseau, au retour dans l'appli ou au prochain lancement.
 * Conflits : chaque envoi porte l'identifiant de l'appareil et un numéro croissant (seq) ; le serveur
 * ignore un envoi plus ancien que le dernier reçu pour cet appareil, et garde un résumé par appareil.
 */
export async function pushNow() {
  const f = read();
  if (!f.code) return null;
  if (pushing) return pushing;
  pushing = (async () => {
    deviceId();
    const seq = (read().seq || 0) + 1;
    write({ ...read(), seq, pending: true });
    try {
      const messages = await rpc('m6_push', { p_code: f.code, p_snapshot: buildSnapshot() });
      lastPush = Date.now();
      const cur = read();
      if (cur.code !== f.code) return null; // délié entre-temps
      const before = new Set((cur.messages || []).map((m) => m.id));
      cur.messages = Array.isArray(messages) ? messages : [];
      cur.lastSync = new Date().toISOString();
      cur.error = '';
      cur.failures = 0;
      // Une nouvelle activité a pu arriver pendant l'envoi : on ne retire « pending » que si rien n'a changé.
      if (cur.seq === seq) cur.pending = false;
      write(cur);
      if (cur.messages.some((m) => !before.has(m.id))) listeners.forEach((fn) => fn(unreadMessages()));
      if (cur.pending) schedulePush();
      return cur.messages;
    } catch (e) {
      const cur = read();
      if (cur.code) {
        cur.error = navigator.onLine === false ? 'hors ligne' : e.message;
        cur.failures = (cur.failures || 0) + 1;
        cur.pending = true;
        write(cur);
        clearTimeout(timer);
        timer = setTimeout(pushNow, backoffDelay(cur.failures));
      }
      return null;
    } finally { pushing = null; }
  })();
  return pushing;
}

export function schedulePush(delay = DEBOUNCE) {
  if (!isLinked()) return;
  const f = read();
  if (!f.pending) write({ ...f, pending: true }); // mémorisé même si l'appli est fermée avant l'envoi
  clearTimeout(timer);
  const wait = Math.max(delay, MIN_INTERVAL - (Date.now() - lastPush));
  timer = setTimeout(pushNow, wait);
}

/** Crée le lien (nouveau code) et envoie un premier résumé. */
export async function createLink() {
  const code = newCode();
  write({ deviceId: read().deviceId, code, createdAt: new Date().toISOString(), messages: [], read: [], seq: 0 });
  const res = await pushNow();
  if (res === null && read().error) { const e = read().error; write({}); throw new Error(e); }
  return code;
}

/**
 * Compte parent (identifiant + mot de passe) : rattache cet appareil au compte, pour que le parent se connecte
 * sur son téléphone sans code ni QR code. Crée le lien famille s'il n'existe pas encore.
 * Renvoie { ok } ou { error, canReset }.
 */
export async function accountLink(login, password, reset = false) {
  if (!isLinked()) await createLink();
  const res = await rpc('m6_account_link', { p_login: login, p_password: password, p_code: read().code, p_reset: reset });
  if (res?.ok) { const f = read(); f.account = String(login).trim().toLowerCase(); write(f); }
  return res || { error: 'Réponse vide du serveur' };
}

export async function unlink() {
  const f = read();
  if (f.code) await rpc('m6_unlink', { p_code: f.code }).catch(() => {});
  write({ deviceId: f.deviceId });
}

/** À appeler une fois au démarrage de l'appli. */
export function startFamilySync() {
  onSave((st) => {
    const f = read();
    if (!f.code) return;
    const sig = `${st.xp}|${st.stats?.answered || 0}|${st.history?.length || 0}`;
    if (f.sig !== sig) { // vraie activité (pas une simple navigation)
      if (f.sig) f.lastActive = new Date().toISOString();
      f.sig = sig;
      write(f);
      schedulePush();
    }
  });
  if (isLinked()) setTimeout(pushNow, 1500); // récupère les messages et vide la file d'attente au lancement
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') schedulePush(1000);
    else if (read().pending) pushNow(); // l'élève quitte l'appli : on tente d'envoyer tout de suite
  });
  window.addEventListener('online', () => schedulePush(1000));
  setInterval(() => { if (document.visibilityState === 'visible') pushNow(); }, 5 * 60 * 1000);
}
