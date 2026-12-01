// Outils communs aux chapitres de lycée (physique-chimie, SVT, histoire) : calculs à trou, dates et frises.
import { pick, sample, fmt, round } from '../../core/utils.js';

/** Exercice de calcul : une seule case numérique (virgule ou point acceptés). */
export function calcul({ notion, question, label, value, unit = '', hint, explanation, steps }) {
  return {
    type: 'trous', notion, question, text: `${label} = ___${unit ? ' ' + unit : ''}`, answers: [[fmt(round(value, 3))]],
    hint, explanation, steps,
  };
}

/**
 * Générateurs de dates pour l'histoire : « En quelle année… ? » et frise chronologique (remise en ordre).
 * @param {{ y: number, e: string }[]} events  y = année, e = événement (« la prise de la Bastille »)
 * @param {string} notion
 */
export function dateGenerators(events, notion) {
  const genAnnee = (rng) => {
    const it = pick(rng, events);
    return {
      type: 'trous', notion, question: `En quelle année a eu lieu ${it.e} ?`, text: 'Année : ___', answers: [[String(it.y)]],
      hint: 'Situe l’événement par rapport aux grandes dates du chapitre (relis la frise de la leçon).',
      explanation: `${it.e[0].toUpperCase()}${it.e.slice(1)} : ${it.y}.`,
    };
  };
  const genFrise = (rng, level) => {
    // Années toutes différentes, pour qu'il n'y ait qu'un seul ordre possible.
    const byYear = new Map();
    for (const ev of sample(rng, events, events.length)) if (!byYear.has(ev.y)) byYear.set(ev.y, ev);
    const pickN = sample(rng, [...byYear.values()], Math.min(level >= 2 ? 5 : 4, byYear.size)).sort((a, b) => a.y - b.y);
    return {
      type: 'ordre', notion: 'Frise chronologique', question: 'Remets ces événements dans l’ordre chronologique (du plus ancien au plus récent).',
      items: pickN.map((x) => x.e), separator: ' → ', hint: 'Commence par l’événement le plus ancien.',
      explanation: pickN.map((x) => `${x.y} : ${x.e}`).join(' ; ') + '.',
    };
  };
  return [genAnnee, genFrise];
}
