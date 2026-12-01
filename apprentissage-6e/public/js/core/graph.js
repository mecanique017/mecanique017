// @ts-check
// Graphe de connaissances : statut de chaque notion (verrouillée, disponible, en cours, maîtrisée)
// et disposition en colonnes par classe (6e → Terminale). Module PUR, testé dans Node.

/** @typedef {import('../types').Chapter} Chapter */
/** @typedef {import('../types').NotionProgress} NotionProgress */
/** @typedef {import('../types').NodeStatus} NodeStatus */
/** @typedef {import('../types').GraphLayout} GraphLayout */

export const GRADE_ORDER = /** @type {const} */ (['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle']);
/** @param {string | undefined} g */
export const gradeOrder = (g) => Math.max(0, GRADE_ORDER.indexOf(/** @type {any} */ (g || '6e')));

/** Seuils : une notion « acquise » débloque la suite ; « maîtrisée » est l'objectif. */
export const ACQUIRED = { mastery: 60, attempts: 3 };
export const MASTERED = { mastery: 80, attempts: 5 };

/**
 * @param {NotionProgress | undefined} n
 * @returns {boolean}
 */
export const isAcquired = (n) => !!n && n.attempts >= ACQUIRED.attempts && n.mastery >= ACQUIRED.mastery;
/** @param {NotionProgress | undefined} n */
export const isMastered = (n) => !!n && n.attempts >= MASTERED.attempts && n.mastery >= MASTERED.mastery;

/**
 * Statut d'un chapitre pour un élève.
 * Un prérequis d'une classe ANTÉRIEURE à celle de l'élève est présumé acquis (vu les années précédentes),
 * sauf si l'élève l'a travaillé ici sans l'acquérir.
 * @param {Chapter} chapter
 * @param {(id: string) => NotionProgress | undefined} progressOf
 * @param {string} studentGrade
 * @param {Map<string, Chapter>} byId
 * @returns {{ status: NodeStatus, missing: string[] }}
 */
export function nodeStatus(chapter, progressOf, studentGrade, byId) {
  const p = progressOf(chapter.id);
  if (isMastered(p)) return { status: 'maitrise', missing: [] };
  const missing = (chapter.prerequisites || []).filter((id) => {
    const pre = byId.get(id);
    if (!pre) return false;
    const pp = progressOf(id);
    if (isAcquired(pp)) return false;
    const presumed = gradeOrder(pre.grade) < gradeOrder(studentGrade) && !(pp && pp.attempts >= ACQUIRED.attempts);
    return !presumed;
  });
  if (p && p.attempts > 0) return { status: 'en-cours', missing };
  return { status: missing.length ? 'verrouille' : 'disponible', missing };
}

/**
 * Profondeur d'un chapitre parmi les prérequis DE LA MÊME CLASSE (pour l'ordonner dans sa colonne).
 * @param {Chapter} c
 * @param {Map<string, Chapter>} byId
 * @param {Map<string, number>} memo
 * @param {Set<string>} [stack]
 * @returns {number}
 */
function intraDepth(c, byId, memo, stack = new Set()) {
  const known = memo.get(c.id);
  if (known !== undefined) return known;
  if (stack.has(c.id)) return 0; // cycle (ne devrait pas exister) : on coupe
  stack.add(c.id);
  let d = 0;
  for (const id of c.prerequisites || []) {
    const pre = byId.get(id);
    if (pre && (pre.grade || '6e') === (c.grade || '6e')) d = Math.max(d, intraDepth(pre, byId, memo, stack) + 1);
  }
  stack.delete(c.id);
  memo.set(c.id, d);
  return d;
}

/**
 * Disposition du graphe : une bande par classe, des sous-colonnes selon la profondeur dans la classe.
 * @param {Chapter[]} chapters
 * @param {{ nodeW?: number, nodeH?: number, gapX?: number, gapY?: number, bandGap?: number }} [opts]
 * @returns {GraphLayout}
 */
export function layoutGraph(chapters, opts = {}) {
  const W = opts.nodeW ?? 196, H = opts.nodeH ?? 62, GX = opts.gapX ?? 46, GY = opts.gapY ?? 18, BAND = opts.bandGap ?? 34, TOP = 44;
  const byId = new Map(chapters.map((c) => [c.id, c]));
  const memo = new Map();
  const grades = GRADE_ORDER.filter((g) => chapters.some((c) => (c.grade || '6e') === g));
  /** @type {GraphLayout['nodes']} */
  const nodes = [];
  /** @type {GraphLayout['bands']} */
  const bands = [];
  let x = 16;
  let height = 0;
  for (const g of grades) {
    const inGrade = chapters.filter((c) => (c.grade || '6e') === g);
    const cols = /** @type {Chapter[][]} */ ([]);
    for (const c of inGrade) (cols[intraDepth(c, byId, memo)] ||= []).push(c);
    const used = cols.filter(Boolean);
    const bandX = x;
    used.forEach((col) => {
      col.sort((a, b) => (a.domain || '').localeCompare(b.domain || '') || a.title.localeCompare(b.title));
      col.forEach((c, row) => {
        nodes.push({ id: c.id, x, y: TOP + row * (H + GY), w: W, h: H, grade: g });
        height = Math.max(height, TOP + (row + 1) * (H + GY));
      });
      x += W + GX;
    });
    bands.push({ grade: g, x: bandX - 10, w: x - GX - bandX + 20 });
    x += BAND - GX + GX;
  }
  /** @type {GraphLayout['edges']} */
  const edges = [];
  const pos = new Map(nodes.map((n) => [n.id, n]));
  for (const c of chapters) for (const pre of c.prerequisites || []) if (pos.has(pre)) edges.push({ from: pre, to: c.id });
  return { nodes, edges, bands, width: x, height: height + 16 };
}

/**
 * Prochaines notions conseillées : disponibles ou en cours, non maîtrisées, de la classe de l'élève d'abord.
 * @param {Chapter[]} chapters
 * @param {(id: string) => NotionProgress | undefined} progressOf
 * @param {string} studentGrade
 * @param {number} [limit]
 */
export function nextSteps(chapters, progressOf, studentGrade, limit = 3) {
  const byId = new Map(chapters.map((c) => [c.id, c]));
  const g = gradeOrder(studentGrade);
  return chapters
    .map((c) => ({ c, ...nodeStatus(c, progressOf, studentGrade, byId) }))
    .filter((x) => (x.status === 'disponible' || x.status === 'en-cours') && gradeOrder(x.c.grade) <= g)
    .sort((a, b) => Math.abs(gradeOrder(a.c.grade) - g) - Math.abs(gradeOrder(b.c.grade) - g) || (a.status === 'en-cours' ? -1 : 1))
    .slice(0, limit)
    .map((x) => x.c);
}

/**
 * Notions liées à un chapitre (prérequis et notions qu'il débloque), pour le surlignage.
 * @param {string} id
 * @param {Chapter[]} chapters
 */
export function neighbours(id, chapters) {
  const c = chapters.find((x) => x.id === id);
  return { before: c?.prerequisites || [], after: chapters.filter((x) => (x.prerequisites || []).includes(id)).map((x) => x.id) };
}
