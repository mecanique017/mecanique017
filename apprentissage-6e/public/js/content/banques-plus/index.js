// Questions supplémentaires greffées sur les chapitres aux banques les plus courtes (variété des séries),
// leçons enrichies et calculs supplémentaires (physique-chimie), questions « expert » (toutes matières).
import { bankGenerators } from '../bank.js';
import college from './college.js';
import civismeSvt from './civisme-svt.js';
import { PC_BANKS, PC_LESSONS, PC_GENERATORS } from './physique-chimie.js';
import EXPERT_BANKS from './expert.js';

export const EXTRA_BANKS = { ...college, ...civismeSvt, ...PC_BANKS };
export const EXTRA_LESSONS = { ...PC_LESSONS };
export const EXTRA_GENERATORS = { ...PC_GENERATORS };
export { EXPERT_BANKS };

/** Ajoute aux chapitres concernés les générateurs et compléments de leçon supplémentaires. */
export function addExtraBanks(chapters) {
  for (const c of chapters) {
    if (!Array.isArray(c.generators)) continue;
    const extra = EXTRA_BANKS[c.id];
    if (extra) c.generators.push(...bankGenerators(extra));
    const expert = EXPERT_BANKS[c.id];
    if (expert) c.generators.push(...bankGenerators(expert));
    if (EXTRA_GENERATORS[c.id]) c.generators.push(...EXTRA_GENERATORS[c.id]);
    const more = EXTRA_LESSONS[c.id];
    if (more && c.lesson) {
      c.lesson.rules = [...(c.lesson.rules || []), ...(more.rules || [])];
      c.lesson.pitfalls = [...(c.lesson.pitfalls || []), ...(more.pitfalls || [])];
    }
  }
}
