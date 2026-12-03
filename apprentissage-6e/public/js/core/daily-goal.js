// @ts-check
// Objectif du jour : assez d'XP ET au moins 8/20 de moyenne dans CHAQUE matière travaillée aujourd'hui.
// Module PUR (aucun DOM, aucun état global) : testé dans Node.

/** Moyenne minimale exigée dans chaque matière travaillée dans la journée (sur 20). */
export const MIN_SUBJECT_AVG = 8;

/**
 * Points sur 20 d'une réponse : juste du 1er coup = 20, juste au 2e essai = 12,
 * fausse = 0 (ou un peu plus si la réponse était partiellement juste, sans jamais atteindre 8).
 * @param {{ correct: boolean, attempt?: number, score?: number }} r
 */
export function answerPoints({ correct, attempt = 1, score = 0 }) {
  if (correct) return attempt === 1 ? 20 : 12;
  return Math.max(0, Math.min(6, Math.round((Number(score) || 0) * 6)));
}

/** @typedef {Record<string, { pts: number, n: number }>} DailySubjects */

/** Ajoute une réponse au bilan du jour (renvoie un NOUVEL objet). @param {DailySubjects} subjects @param {string} subject @param {number} pts */
export function addAnswer(subjects, subject, pts) {
  if (!subject) return subjects;
  const cur = subjects[subject] || { pts: 0, n: 0 };
  return { ...subjects, [subject]: { pts: cur.pts + pts, n: cur.n + 1 } };
}

/** Moyenne sur 20 arrondie au dixième. @param {{ pts: number, n: number }} s */
export const average = (s) => (s && s.n ? Math.round((s.pts / s.n) * 10) / 10 : 0);

/**
 * État de l'objectif du jour.
 * @param {{ xp: number, subjects?: DailySubjects }} daily
 * @param {number} goal XP à atteindre
 */
export function dailyGoalStatus(daily, goal) {
  const subjects = Object.entries(daily.subjects || {}).filter(([, s]) => s && s.n > 0)
    .map(([id, s]) => ({ id, note: average(s), n: s.n, ok: average(s) >= MIN_SUBJECT_AVG }));
  const failing = subjects.filter((s) => !s.ok).sort((a, b) => a.note - b.note);
  const xpOk = (daily.xp || 0) >= goal;
  return { xp: daily.xp || 0, goal, xpOk, subjects, failing, reached: xpOk && failing.length === 0 };
}

/** Note au format français : 7,5/20. @param {number} n */
export const noteLabel = (n) => `${String(n).replace('.', ',')}/20`;
