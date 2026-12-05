// @ts-check
// Arcade des matières : mini-jeux éducatifs construits sur les générateurs d'exercices de TOUTES les matières.
// Collège : formats dynamiques (quiz éclair, tri express). Lycée : résolution de problèmes et analyse
// (escape game, détective de l'erreur, labo des courbes). Module PUR : règles, sélection, récompenses.

/** @typedef {import('../types').Chapter} Chapter */

const GRADE_ORDER = ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'];
/** @param {string | undefined} g */
export const gradeRank = (g) => Math.max(0, GRADE_ORDER.indexOf(g || '6e'));
/** @param {string | undefined} g */
export const cycleOf = (g) => (gradeRank(g) >= 4 ? 'lycee' : 'college');

/** Catalogue. `cycle` = public pour lequel le jeu est mis en avant (tous restent jouables). */
export const ARCADE_GAMES = [
  { id: 'quiz', emoji: '⚡', title: 'Quiz éclair', cycle: 'college', mechanic: 'Rapidité', desc: '60 secondes de questions rapides, avec des combos. La difficulté s’adapte à chaque réponse.' },
  { id: 'tri', emoji: '🗂️', title: 'Tri express', cycle: 'college', mechanic: 'Tri', desc: 'Range chaque carte du bon côté (vrai/faux, dans la catégorie ou non) avant la fin du chrono.' },
  { id: 'escape', emoji: '🔐', title: 'Escape game', cycle: 'lycee', mechanic: 'Résolution de problèmes', desc: '3 salles verrouillées, des problèmes de plus en plus durs, 3 vies : sors du labo !' },
  { id: 'detective', emoji: '🔎', title: 'Détective de l’erreur', cycle: 'lycee', mechanic: 'Analyse', desc: 'Un élève propose une réponse : est-elle juste ? Si non, trouve l’erreur et la bonne réponse.' },
  { id: 'labo', emoji: '📈', title: 'Labo des courbes', cycle: 'lycee', mechanic: 'Simulation', desc: 'Règle les paramètres a, α et β pour superposer ta parabole à la courbe cible.', subjects: ['maths'] },
];
export const gameById = (/** @type {string} */ id) => ARCADE_GAMES.find((g) => g.id === id);
/** Bit de chaque jeu (statistique « jeux différents essayés »). */
export const gameBit = (/** @type {string} */ id) => 1 << Math.max(0, ARCADE_GAMES.findIndex((g) => g.id === id));
export const ALL_GAMES_MASK = (1 << ARCADE_GAMES.length) - 1;

/**
 * Chapitres jouables pour une matière et une classe : la classe de l'élève et les deux précédentes,
 * en privilégiant sa classe (on élargit aux classes antérieures s'il n'y a rien dans cette fenêtre).
 * @param {Chapter[]} chapters
 * @param {{ subject?: string, grade?: string }} opts subject 'tout' = toutes les matières
 */
export function arcadeChapters(chapters, { subject = 'tout', grade = '6e' } = {}) {
  const me = gradeRank(grade);
  const ok = chapters.filter((c) => c.generators?.length && !(/** @type {any} */ (c)).series && c.id !== 'dictees' && !(/** @type {any} */ (c)).custom
    && (subject === 'tout' || c.subject === subject));
  const reachable = ok.filter((c) => gradeRank(c.grade) <= me);
  // Fenêtre : la classe de l'élève et les deux précédentes (on élargit s'il n'y a rien dans cette fenêtre).
  const near = reachable.filter((c) => gradeRank(c.grade) >= me - 2);
  const pool = near.length ? near : reachable.length ? reachable : ok;
  // Pondération : la classe de l'élève compte triple, l'année précédente double.
  return pool.flatMap((c) => { const d = me - gradeRank(c.grade); return d === 0 ? [c, c, c] : d === 1 ? [c, c] : [c]; });
}

/** Matières disponibles pour l'arcade (au moins un chapitre jouable). */
export function arcadeSubjects(subjects, grade) {
  return subjects.filter((s) => arcadeChapters(s.chapters, { subject: s.id, grade }).length);
}

/**
 * Niveau de départ (2 ou 3) d'après la maîtrise moyenne des chapitres joués ; au lycée, jamais en dessous de 2
 * pour les jeux d'analyse, afin de proposer des défis plus complexes.
 * @param {number[]} masteries maîtrises (0–100)
 * @param {{ grade?: string, game?: string }} [opts]
 */
export function startLevel(masteries, { grade = '6e', game = 'quiz' } = {}) {
  const avg = masteries.length ? masteries.reduce((a, b) => a + b, 0) / masteries.length : 0;
  let lvl = avg >= 50 ? 3 : 2; // exigence relevée : jamais en dessous de « Moyen » au départ
  if (cycleOf(grade) === 'lycee' && gameById(game)?.cycle === 'lycee') lvl = Math.max(2, lvl);
  return lvl;
}

/** Points d'une bonne réponse au Quiz éclair / Tri express selon le combo (×1, ×2 dès 3, ×3 dès 6). */
export const comboMultiplier = (/** @type {number} */ combo) => (combo >= 6 ? 3 : combo >= 3 ? 2 : 1);

/**
 * Récompense en pièces (jetons virtuels) d'une partie. Plafonnée par partie pour éviter l'« usine à pièces ».
 * @param {{ game: string, good?: number, rooms?: number, won?: boolean, cases?: number, curves?: number, firstTry?: number, level?: number, record?: boolean }} r
 */
export function arcadeReward(r) {
  const lvlBonus = 1 + ((r.level || 1) - 1) * 0.25; // niveau 3 : +50 %
  let coins = 0;
  switch (r.game) {
    case 'quiz': coins = Math.min(20, Math.floor((r.good || 0) / 2)); break;
    case 'tri': coins = Math.min(20, Math.floor((r.good || 0) / 2)); break;
    case 'escape': coins = 8 * (r.rooms || 0) + (r.won ? 12 : 0); break;
    case 'detective': coins = Math.min(24, 3 * (r.cases || 0)); break;
    case 'labo': coins = Math.min(25, 4 * (r.firstTry || 0) + 2 * Math.max(0, (r.curves || 0) - (r.firstTry || 0))); break;
    default: coins = 0;
  }
  coins = Math.round(coins * lvlBonus) + (r.record ? 5 : 0);
  return Math.max(0, coins);
}

// ─── Labo des courbes : paraboles y = a(x − α)² + β ──────────────────────────────
const A_VALUES = { 1: [1, -1], 2: [1, -1, 2, -2], 3: [0.5, -0.5, 1, -1, 2, -2] };
/** Valeurs proposées pour a selon le niveau. @param {number} level */
export const aValues = (level) => A_VALUES[/** @type {1|2|3} */ (Math.min(3, Math.max(1, level)))];
/**
 * Parabole cible selon le niveau.
 * @param {() => number} rand
 * @param {number} level
 */
export function targetParabola(rand, level) {
  const as = aValues(level);
  const span = level >= 3 ? 4 : 3;
  const ri = (/** @type {number} */ n) => Math.floor(rand() * (2 * n + 1)) - n;
  return { a: as[Math.floor(rand() * as.length)], alpha: ri(span), beta: ri(level >= 2 ? 5 : 3) };
}
/** f(x) = a(x − α)² + β */
export const parabola = (/** @type {{a:number,alpha:number,beta:number}} */ p, /** @type {number} */ x) => p.a * (x - p.alpha) ** 2 + p.beta;
/** Écart entre deux paraboles : quels paramètres diffèrent. */
export function compareParabola(mine, target) {
  return { a: mine.a === target.a, alpha: mine.alpha === target.alpha, beta: mine.beta === target.beta, ok: mine.a === target.a && mine.alpha === target.alpha && mine.beta === target.beta };
}
/** Écriture lisible : 2(x − 3)² − 1 */
export function formatParabola(/** @type {{a:number,alpha:number,beta:number}} */ p) {
  const a = p.a === 1 ? '' : p.a === -1 ? '−' : String(p.a).replace('-', '−').replace('.', ',');
  const x = p.alpha === 0 ? 'x²' : `(x ${p.alpha > 0 ? '−' : '+'} ${Math.abs(p.alpha)})²`;
  const b = p.beta === 0 ? '' : ` ${p.beta > 0 ? '+' : '−'} ${Math.abs(p.beta)}`;
  return `${a}${x}${b}`;
}
