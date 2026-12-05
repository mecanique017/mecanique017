// Difficulté adaptative EN TEMPS RÉEL pendant une série (règles pures, testables).
// - 2 bonnes réponses du premier coup d'affilée → niveau supérieur ;
// - 2 erreurs d'affilée → niveau inférieur (une seule erreur ne suffit plus : exigence relevée) ;
// - 3 réponses trouvées seulement au 2e essai d'affilée → niveau inférieur.
export function createAdaptive(start = 1, { min = 1, max = 3 } = {}) {
  let level = Math.min(max, Math.max(min, start));
  let up = 0, down = 0;
  return {
    get level() { return level; },
    /** @returns {'up'|'down'|null} le changement de niveau éventuel */
    record({ correct, attempt }) {
      if (correct && attempt === 1) {
        down = 0;
        if (++up >= 2 && level < max) { level++; up = 0; return 'up'; }
        return null;
      }
      up = 0;
      down += correct ? 1 : 1.5; // erreur : 1,5 ; réussite au 2e essai : 1
      if (down >= 3) {
        down = 0;
        if (level > min) { level--; return 'down'; }
      }
      return null;
    },
  };
}
