// Outils d'écriture mathématique pour les chapitres du collège et du lycée (formules LaTeX entre $…$).
import { fmt } from '../core/utils.js';

/** Nombre au format français dans une formule LaTeX : 2,5 → 2{,}5 ; −3 → -3. */
export const tex = (n) => fmt(n).replace(',', '{,}');
/** Nombre entre parenthèses s'il est négatif : (-3). */
export const texP = (n) => (n < 0 ? `(${tex(n)})` : tex(n));

/**
 * Polynôme lisible en LaTeX à partir de ses coefficients, du plus haut degré au plus bas.
 * poly([2, -3, 1]) → « 2x^2 - 3x + 1 » ; poly([1, 0, -4]) → « x^2 - 4 ».
 */
export function poly(coefs, v = 'x') {
  const deg = coefs.length - 1;
  let out = '';
  coefs.forEach((c, i) => {
    const p = deg - i;
    if (c === 0) return;
    const abs = Math.abs(c);
    const sign = c < 0 ? (out ? ' - ' : '-') : out ? ' + ' : '';
    const coef = p === 0 ? tex(abs) : abs === 1 ? '' : tex(abs);
    const varPart = p === 0 ? '' : p === 1 ? v : `${v}^${p}`;
    out += sign + coef + varPart;
  });
  return out || '0';
}

/** Valeur d'un polynôme en x. */
export const polyAt = (coefs, x) => coefs.reduce((acc, c) => acc * x + c, 0);

/** « + 3 » / « - 3 » pour écrire « x + 3 ». */
export const signed = (n) => (n < 0 ? `- ${tex(-n)}` : `+ ${tex(n)}`);
