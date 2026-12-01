// Questions supplémentaires greffées sur les chapitres aux banques les plus courtes (variété des séries).
import { bankGenerators } from '../bank.js';
import college from './college.js';
import civismeSvt from './civisme-svt.js';

export const EXTRA_BANKS = { ...college, ...civismeSvt };

/** Ajoute aux chapitres concernés les générateurs issus des banques supplémentaires. */
export function addExtraBanks(chapters) {
  for (const c of chapters) {
    const extra = EXTRA_BANKS[c.id];
    if (extra && Array.isArray(c.generators)) c.generators.push(...bankGenerators(extra));
  }
}
