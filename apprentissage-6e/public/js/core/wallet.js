// @ts-check
// Jetons virtuels (« pièces ») : règles de gain, en un seul endroit. Module PUR (aucun DOM, aucun stockage).
// Les pièces se gagnent UNIQUEMENT en apprenant ; il n'existe aucun achat avec de l'argent réel,
// aucune publicité, aucun échange entre élèves. Elles servent à personnaliser l'avatar (boutique, créateur).

/** Montants de chaque gain (modifier ici pour rééquilibrer l'économie). */
export const COIN_RULES = Object.freeze({
  correctFirstTry: 2,      // bonne réponse du premier coup
  series: 5,               // série terminée
  perfectSeries: 15,       // série sans faute
  moduleFirstValidation: 25, // module (chapitre) validé pour la première fois (≥ 80 %), Civisme
  moduleRevalidation: 5,   // module déjà validé, réussi à nouveau
  situation: 3,            // mise en situation réussie du premier coup (Civisme), en plus de la bonne réponse
});

/** Seuil de validation d'un module : 80 % de bonnes réponses du premier coup, sur au moins 5 questions. */
export const VALIDATION = Object.freeze({ ratio: 0.8, minQuestions: 5 });

/** Le module est-il validé par cette série ? */
export function isModuleValidated(score = 0, total = 0) {
  return total >= VALIDATION.minQuestions && score / total >= VALIDATION.ratio;
}

/**
 * Pièces gagnées en fin de série.
 * @param {{ score: number, total: number, timed?: boolean, validates?: boolean, alreadyValidated?: boolean }} p
 *   validates : la matière récompense la validation de module (Civisme)
 * @returns {{ coins: number, validated: boolean, firstValidation: boolean }}
 */
export function seriesReward({ score, total, timed = false, validates = false, alreadyValidated = false }) {
  if (timed) return { coins: 0, validated: false, firstValidation: false };
  let coins = total > 0 && score === total ? COIN_RULES.perfectSeries : COIN_RULES.series;
  const validated = validates && isModuleValidated(score, total);
  if (validated) coins += alreadyValidated ? COIN_RULES.moduleRevalidation : COIN_RULES.moduleFirstValidation;
  return { coins, validated, firstValidation: validated && !alreadyValidated };
}

/** Une réponse est-elle une mise en situation (Civisme) ? @param {{ notion?: string } | undefined} exercise */
export const isSituation = (exercise) => exercise?.notion === 'Mise en situation';
