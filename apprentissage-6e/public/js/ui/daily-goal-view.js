// Affichage de l'objectif du jour : message clair quand une matière est sous 8/20 de moyenne aujourd'hui.
import { h } from './dom.js';
import { SUBJECTS } from '../content/index.js';
import { MIN_SUBJECT_AVG, noteLabel } from '../core/daily-goal.js';

const subjectName = (id) => {
  const s = SUBJECTS.find((x) => x.id === id);
  return s ? `${s.emoji} ${s.name}` : id === 'perso' ? '📁 Mes modules' : id;
};

/** Phrase listant les matières sous la moyenne requise. */
export function failingText(status) {
  return status.failing.map((f) => `${subjectName(f.id)} (${noteLabel(f.note)})`).join(', ');
}

/**
 * Bandeau d'alerte (ou null si tout va bien).
 * @param {{ failing: any[], xpOk: boolean, reached: boolean }} status
 * @param {{ compact?: boolean }} [opts]
 */
export function dailyGoalWarning(status, { compact = false } = {}) {
  if (!status.failing.length) return null;
  const list = failingText(status);
  const many = status.failing.length > 1;
  return h('div.banner.daily-warn', { role: 'status' },
    h('strong', status.xpOk ? '⚠️ Objectif du jour pas encore validé' : '⚠️ Attention à ta moyenne'),
    h('span', ` : il faut au moins ${MIN_SUBJECT_AVG}/20 de moyenne dans chaque matière travaillée aujourd’hui. `),
    h('span', `${many ? 'Matières à retravailler' : 'Matière à retravailler'} : ${list}.`),
    compact ? null : h('span', ' Refais une série dans cette matière, en lisant bien la leçon avant : ta moyenne du jour remontera.'));
}
