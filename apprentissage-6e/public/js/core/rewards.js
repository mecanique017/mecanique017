// @ts-check
// Moteur d'engagement : série avec « gel de série », quêtes quotidiennes et hebdomadaires, pièces,
// boutique d'avatar et ligues hebdomadaires simulées. Fonctions PURES (aucun DOM, aucun stockage) :
// state.js les applique à la progression ; les tests les vérifient dans Node.
import { makeRng, daysBetween, addDays } from './utils.js';
import { PORTRAIT_KEYS } from '../content/avatars.js';
import { encodeConfig, randomConfig } from '../content/avatar-builder.js';

/** @typedef {import('../types').StreakState} StreakState */
/** @typedef {import('../types').Quest} Quest */
/** @typedef {import('../types').QuestBoard} QuestBoard */
/** @typedef {import('../types').ShopItem} ShopItem */
/** @typedef {import('../types').LeagueEntry} LeagueEntry */
/** @typedef {import('../types').LeagueState} LeagueState */
/** @typedef {import('../types').LeagueTier} LeagueTier */

export const MAX_FREEZES = 3;

/** Graine numérique stable à partir d'un texte (date, semaine…). */
export function seedOf(text) {
  let h = 2166136261;
  for (const ch of String(text)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

// ─── Série et gel de série ──────────────────────────────────────────────────
/**
 * Met à jour la série pour une activité le jour `today`. Les jours manqués sont couverts par des
 * gels de série s'il y en a assez (la série continue), sinon la série repart à 1.
 * @param {StreakState} s
 * @param {string} today AAAA-MM-JJ
 * @returns {{ streak: StreakState, usedFreezes: number, broken: boolean }}
 */
export function applyActivity(s, today) {
  const st = { ...s, frozen: [...(s.frozen || [])] };
  if (st.last === today) return { streak: st, usedFreezes: 0, broken: false };
  let used = 0, broken = false;
  if (!st.last) st.count = 1;
  else {
    const gap = daysBetween(st.last, today);
    if (gap <= 1) st.count += 1;
    else {
      const missed = gap - 1;
      if (missed <= st.freezes) {
        used = missed;
        st.freezes -= missed;
        for (let i = 1; i <= missed; i++) st.frozen.push(addDays(st.last, i));
        st.count += 1;
      } else { st.count = 1; broken = true; }
    }
  }
  st.last = today;
  st.best = Math.max(st.best, st.count);
  st.frozen = st.frozen.slice(-30);
  return { streak: st, usedFreezes: used, broken };
}

/**
 * Série affichée aujourd'hui : intacte si l'élève a joué hier/aujourd'hui, ou si ses gels couvrent les jours manqués.
 * @param {StreakState} s
 * @param {string} today
 * @returns {{ count: number, protectedDays: number }}
 */
export function displayedStreak(s, today) {
  if (!s.last) return { count: 0, protectedDays: 0 };
  const gap = daysBetween(s.last, today);
  if (gap <= 1) return { count: s.count, protectedDays: 0 };
  const missed = gap - 1;
  return missed <= s.freezes ? { count: s.count, protectedDays: missed } : { count: 0, protectedDays: 0 };
}

// ─── Quêtes ─────────────────────────────────────────────────────────────────
/** @type {Array<Omit<Quest, 'id' | 'period' | 'progress' | 'claimed'>>} */
const DAILY_TEMPLATES = [
  { kind: 'sans-faute', subject: 'maths', target: 3, emoji: '📐', title: 'Réussir 3 exercices de maths sans erreur', reward: { xp: 20, coins: 30 } },
  { kind: 'sans-faute', subject: 'francais', target: 3, emoji: '🇫🇷', title: 'Réussir 3 exercices de français sans erreur', reward: { xp: 20, coins: 30 } },
  { kind: 'bonnes-reponses', target: 10, emoji: '✅', title: 'Donner 10 bonnes réponses', reward: { xp: 20, coins: 25 } },
  { kind: 'ecoutes', target: 2, emoji: '🔊', title: 'Écouter 2 explications audio', reward: { xp: 10, coins: 20 } },
  { kind: 'xp', target: 50, emoji: '⭐', title: 'Gagner 50 XP', reward: { xp: 15, coins: 25 } },
  { kind: 'series', target: 2, emoji: '🎯', title: 'Terminer 2 séries d’exercices', reward: { xp: 20, coins: 30 } },
  { kind: 'defi', target: 1, emoji: '⚡', title: 'Jouer au défi du jour', reward: { xp: 10, coins: 20 } },
];
/** @type {Array<Omit<Quest, 'id' | 'period' | 'progress' | 'claimed'>>} */
const WEEKLY_TEMPLATES = [
  { kind: 'bonnes-reponses', target: 60, emoji: '🏆', title: 'Donner 60 bonnes réponses cette semaine', reward: { xp: 60, coins: 120, freezes: 1 } },
  { kind: 'series', target: 10, emoji: '📚', title: 'Terminer 10 séries cette semaine', reward: { xp: 60, coins: 120 } },
  { kind: 'defi', target: 4, emoji: '⚡', title: 'Jouer 4 défis du jour cette semaine', reward: { xp: 40, coins: 80, freezes: 1 } },
];

/**
 * Tirage déterministe des quêtes (les mêmes pour la journée / la semaine).
 * @param {string} day
 * @param {string} week
 * @param {QuestBoard | null} [previous] tableau précédent : on garde ce qui n'a pas changé de période
 * @returns {QuestBoard}
 */
export function questBoard(day, week, previous = null) {
  const make = (/** @type {any} */ t, /** @type {'jour'|'semaine'} */ period, /** @type {string} */ key, /** @type {number} */ i) => /** @type {Quest} */ ({ ...t, id: `${period}-${key}-${i}`, period, progress: 0, claimed: false });
  const pickDistinct = (/** @type {any[]} */ list, /** @type {number} */ n, /** @type {number} */ seed) => {
    const rng = makeRng(seed);
    const pool = [...list];
    const out = [];
    const kinds = new Set();
    while (out.length < n && pool.length) {
      const [t] = pool.splice(Math.floor(rng() * pool.length), 1);
      const k = `${t.kind}:${t.subject || ''}`;
      if (t.kind === 'sans-faute' && [...kinds].some((x) => x.startsWith('sans-faute'))) continue; // une seule quête « sans faute » par jour
      kinds.add(k); out.push(t);
    }
    return out;
  };
  const daily = previous?.day === day ? previous.daily : pickDistinct(DAILY_TEMPLATES, 3, seedOf(day)).map((t, i) => make(t, 'jour', day, i));
  const weekly = previous?.week === week ? previous.weekly : pickDistinct(WEEKLY_TEMPLATES, 2, seedOf(week)).map((t, i) => make(t, 'semaine', week, i));
  return { day, week, daily, weekly };
}

/** @typedef {{ type: 'answer', correct: boolean, firstTry: boolean, subject: string } | { type: 'listen' } | { type: 'xp', amount: number } | { type: 'series' } | { type: 'defi' }} QuestEvent */

/**
 * Fait avancer les quêtes ; renvoie les quêtes qui viennent d'être complétées (à réclamer).
 * @param {QuestBoard} board
 * @param {QuestEvent} ev
 * @returns {Quest[]}
 */
export function advanceQuests(board, ev) {
  /** @type {Quest[]} */
  const done = [];
  for (const q of [...board.daily, ...board.weekly]) {
    if (q.progress >= q.target) continue;
    let inc = 0;
    if (ev.type === 'answer') {
      if (q.kind === 'bonnes-reponses' && ev.correct) inc = 1;
      if (q.kind === 'sans-faute' && ev.correct && ev.firstTry && (!q.subject || q.subject === ev.subject)) inc = 1;
    } else if (ev.type === 'listen' && q.kind === 'ecoutes') inc = 1;
    else if (ev.type === 'xp' && q.kind === 'xp') inc = ev.amount;
    else if (ev.type === 'series' && q.kind === 'series') inc = 1;
    else if (ev.type === 'defi' && q.kind === 'defi') inc = 1;
    if (!inc) continue;
    q.progress = Math.min(q.target, q.progress + inc);
    if (q.progress >= q.target) done.push(q);
  }
  return done;
}

// ─── Boutique (100 % gratuite : on achète avec les pièces gagnées en révisant) ─────────────
/** @type {ShopItem[]} */
export const SHOP = [
  // Accessoires (portés au-dessus de l'avatar)
  { id: 'acc-casquette', category: 'accessoire', name: 'Casquette', visual: '🧢', price: 60, level: 1, rarity: 'commun' },
  { id: 'acc-chapeau', category: 'accessoire', name: 'Chapeau haut-de-forme', visual: '🎩', price: 90, level: 1, rarity: 'commun' },
  { id: 'acc-lunettes', category: 'accessoire', name: 'Lunettes de soleil', visual: '🕶️', price: 120, level: 2, rarity: 'commun' },
  { id: 'acc-casque', category: 'accessoire', name: 'Casque audio', visual: '🎧', price: 150, level: 2, rarity: 'rare' },
  { id: 'acc-toque', category: 'accessoire', name: 'Toque de diplômé', visual: '🎓', price: 250, level: 3, rarity: 'rare' },
  { id: 'acc-baguette', category: 'accessoire', name: 'Baguette magique', visual: '🪄', price: 320, level: 4, rarity: 'epique' },
  { id: 'acc-couronne', category: 'accessoire', name: 'Couronne', visual: '👑', price: 500, level: 6, rarity: 'legendaire' },
  // Tenues (couleur du maillot / de l'anneau d'avatar)
  { id: 'tenue-blanc', category: 'tenue', name: 'Blanc', visual: '#ffffff', price: 0, level: 1, rarity: 'commun' },
  { id: 'tenue-bleu', category: 'tenue', name: 'Bleu', visual: '#1e5bd8', price: 0, level: 1, rarity: 'commun' },
  { id: 'tenue-rouge', category: 'tenue', name: 'Rouge', visual: '#d63031', price: 60, level: 1, rarity: 'commun' },
  { id: 'tenue-vert', category: 'tenue', name: 'Vert', visual: '#00a37a', price: 60, level: 1, rarity: 'commun' },
  { id: 'tenue-violet', category: 'tenue', name: 'Violet', visual: '#6244f0', price: 100, level: 2, rarity: 'rare' },
  { id: 'tenue-noir', category: 'tenue', name: 'Noir', visual: '#2d3436', price: 120, level: 3, rarity: 'rare' },
  { id: 'tenue-or', category: 'tenue', name: 'Or', visual: '#d4a017', price: 400, level: 5, rarity: 'legendaire' },
  // Avatars
  { id: 'av-dragon', category: 'avatar', name: 'Dragon', visual: '🐉', price: 150, level: 2, rarity: 'rare' },
  { id: 'av-dino', category: 'avatar', name: 'Dinosaure', visual: '🦖', price: 150, level: 2, rarity: 'rare' },
  { id: 'av-robot', category: 'avatar', name: 'Robot', visual: '🤖', price: 200, level: 3, rarity: 'rare' },
  { id: 'av-heros', category: 'avatar', name: 'Super-héros', visual: '🦸', price: 260, level: 4, rarity: 'epique' },
  { id: 'av-mage', category: 'avatar', name: 'Magicien', visual: '🧙', price: 300, level: 5, rarity: 'epique' },
  { id: 'av-chevre', category: 'avatar', name: 'GOAT', visual: '🐐', price: 600, level: 7, rarity: 'legendaire' },
  // Badges (affichés à côté du nom)
  { id: 'badge-etoile', category: 'badge', name: 'Étoile', visual: '⭐', price: 50, level: 1, rarity: 'commun' },
  { id: 'badge-flamme', category: 'badge', name: 'Flamme', visual: '🔥', price: 120, level: 2, rarity: 'rare' },
  { id: 'badge-medaille', category: 'badge', name: 'Médaille', visual: '🏅', price: 200, level: 3, rarity: 'rare' },
  { id: 'badge-diamant', category: 'badge', name: 'Diamant', visual: '💎', price: 450, level: 6, rarity: 'legendaire' },
  // Titres
  { id: 'titre-curieux', category: 'titre', name: 'Esprit curieux', visual: 'Esprit curieux', price: 40, level: 1, rarity: 'commun' },
  { id: 'titre-maths', category: 'titre', name: 'Génie des maths', visual: 'Génie des maths', price: 250, level: 3, rarity: 'rare' },
  { id: 'titre-plume', category: 'titre', name: 'Plume d’or', visual: 'Plume d’or', price: 250, level: 3, rarity: 'rare' },
  { id: 'titre-explorateur', category: 'titre', name: 'Grand explorateur', visual: 'Grand explorateur', price: 300, level: 4, rarity: 'epique' },
  { id: 'titre-legende', category: 'titre', name: 'Légende du savoir', visual: 'Légende du savoir', price: 800, level: 8, rarity: 'legendaire' },
  // Thèmes visuels (couleur principale de l'application, contrastes AA vérifiés)
  { id: 'theme-ocean', category: 'theme', name: 'Océan', visual: 'ocean', price: 150, level: 2, rarity: 'rare' },
  { id: 'theme-foret', category: 'theme', name: 'Forêt', visual: 'foret', price: 150, level: 2, rarity: 'rare' },
  { id: 'theme-coucher', category: 'theme', name: 'Coucher de soleil', visual: 'coucher', price: 200, level: 3, rarity: 'epique' },
  { id: 'theme-galaxie', category: 'theme', name: 'Galaxie', visual: 'galaxie', price: 300, level: 5, rarity: 'legendaire' },
];
export const shopItem = (/** @type {string} */ id) => SHOP.find((i) => i.id === id) || null;

/**
 * Vérifie un achat.
 * @param {{ coins: number, level: number, inventory: string[] }} who
 * @param {ShopItem} item
 * @returns {{ ok: true } | { ok: false, reason: string }}
 */
export function canBuy(who, item) {
  if (who.inventory.includes(item.id)) return { ok: false, reason: 'Déjà dans ton inventaire.' };
  if (who.level < item.level) return { ok: false, reason: `Disponible au niveau ${item.level}.` };
  if (who.coins < item.price) return { ok: false, reason: `Il te manque ${item.price - who.coins} pièces.` };
  return { ok: true };
}

// ─── Ligues hebdomadaires (simulées, aucun serveur) ────────────────────────────────────
/** @type {LeagueTier[]} */
export const TIERS = ['Bronze', 'Argent', 'Or', 'Saphir', 'Rubis', 'Diamant'];
export const TIER_EMOJI = ['🥉', '🥈', '🥇', '🔷', '♦️', '💎'];
const NAMES = ['Lina', 'Noé', 'Jade', 'Hugo', 'Inès', 'Malo', 'Chloé', 'Rayan', 'Zoé', 'Adam', 'Léna', 'Sacha', 'Nina', 'Yanis', 'Lou', 'Ethan', 'Mia', 'Nolan', 'Emma', 'Gabriel'];
// Les joueurs simulés ont des avatars 3D (portraits), comme les élèves.
const AVATARS = PORTRAIT_KEYS.map((k) => `p:${k}`);
const PROMOTE = 3, RELEGATE = 3, SIZE = 10;

/** Fraction écoulée d'une semaine ISO (lundi 0 h → dimanche 24 h). */
export function weekProgress(now = new Date()) {
  const day = (now.getDay() + 6) % 7; // lundi = 0
  return Math.min(1, (day + (now.getHours() * 60 + now.getMinutes()) / 1440) / 7);
}

/**
 * Classement de la semaine : 9 joueurs simulés (stables pour la semaine et la ligue) + l'élève.
 * L'objectif des joueurs simulés grandit avec la ligue ; leur score avance au fil de la semaine.
 * @param {string} week
 * @param {number} tier
 * @param {{ name: string, avatar: string, xp: number }} me
 * @param {number} [progress] fraction de semaine écoulée (1 = semaine terminée)
 * @returns {LeagueEntry[]}
 */
export function leaderboard(week, tier, me, progress = weekProgress()) {
  const rng = makeRng(seedOf(`${week}|${tier}`));
  const base = 120 + tier * 90; // XP hebdomadaire typique dans cette ligue
  /** @type {LeagueEntry[]} */
  const bots = [];
  const names = [...NAMES];
  for (let i = 0; i < SIZE - 1; i++) {
    const [name] = names.splice(Math.floor(rng() * names.length), 1);
    const target = Math.round(base * (0.35 + rng() * 1.4));
    const pace = 0.75 + rng() * 0.5; // certains finissent vite, d'autres tard
    bots.push({ id: `bot-${i}`, name: name || `Joueur ${i + 1}`, avatar: i % 2 ? encodeConfig(randomConfig(rng)) : AVATARS[Math.floor(rng() * AVATARS.length)] || '🙂', xp: Math.round(target * Math.min(1, progress ** pace)), me: false });
  }
  return [...bots, { id: 'me', name: me.name || 'Moi', avatar: me.avatar, xp: me.xp, me: true }].sort((a, b) => b.xp - a.xp || (a.me ? -1 : 1));
}

/**
 * Fin de semaine : promotion (3 premiers), relégation (3 derniers) ou maintien.
 * @param {LeagueState} league
 * @param {string} currentWeek
 * @param {(week: string) => number} weeklyXpOf
 * @param {{ name: string, avatar: string }} me
 * @returns {LeagueState}
 */
export function settleLeague(league, currentWeek, weeklyXpOf, me) {
  if (league.week === currentWeek) return league;
  if (!league.week) return { tier: league.tier || 0, week: currentWeek };
  const board = leaderboard(league.week, league.tier, { ...me, xp: weeklyXpOf(league.week) }, 1);
  const rank = board.findIndex((e) => e.me) + 1;
  const played = weeklyXpOf(league.week) > 0;
  let tier = league.tier;
  /** @type {LeagueState['lastResult']} */
  let lastResult = 'maintenu';
  if (rank <= PROMOTE && played && tier < TIERS.length - 1) { tier++; lastResult = 'promu'; }
  else if (rank > SIZE - RELEGATE && tier > 0) { tier--; lastResult = 'relegue'; }
  return { tier, week: currentWeek, lastResult };
}
