// Graphe de connaissances : classe et prérequis de chaque chapitre déjà existant.
// (Les nouveaux chapitres déclarent eux-mêmes `grade`, `track` et `prerequisites`.)
// Un prérequis = une notion qu'il vaut mieux maîtriser avant d'aborder le chapitre.
export const META = {
  // Français 6e
  'classes-grammaticales': { grade: '6e', prerequisites: [] },
  fonctions: { grade: '6e', prerequisites: ['classes-grammaticales'] },
  'accords-gn': { grade: '6e', prerequisites: ['classes-grammaticales'] },
  'accord-sujet-verbe': { grade: '6e', prerequisites: ['fonctions'] },
  'conj-present': { grade: '6e', prerequisites: [] },
  'conj-imparfait-ps': { grade: '6e', prerequisites: ['conj-present'] },
  'conj-futur': { grade: '6e', prerequisites: ['conj-present'] },
  homophones: { grade: '6e', prerequisites: ['classes-grammaticales', 'conj-present'] },
  vocabulaire: { grade: '6e', prerequisites: [] },
  'figures-de-style': { grade: '6e', prerequisites: ['vocabulaire'] },
  lecture: { grade: '6e', prerequisites: ['vocabulaire'] },
  dictees: { grade: '6e', prerequisites: ['accords-gn', 'accord-sujet-verbe', 'homophones'] },
  // Maths 6e
  'math-nombres': { grade: '6e', prerequisites: [] },
  'math-calcul': { grade: '6e', prerequisites: ['math-nombres'] },
  'math-fractions': { grade: '6e', prerequisites: ['math-calcul'] },
  'math-proportionnalite': { grade: '6e', prerequisites: ['math-fractions'] },
  'math-grandeurs': { grade: '6e', prerequisites: ['math-calcul'] },
  'math-geometrie': { grade: '6e', prerequisites: [] },
  // Sciences, histoire-géo, anglais 6e
  'sci-matiere': { grade: '6e', prerequisites: [] },
  'sci-energie': { grade: '6e', prerequisites: ['sci-matiere'] },
  'sci-vivant': { grade: '6e', prerequisites: [] },
  'sci-terre': { grade: '6e', prerequisites: [] },
  'sci-techno': { grade: '6e', prerequisites: ['sci-energie'] },
  'hg-prehistoire': { grade: '6e', prerequisites: [] },
  'hg-antiquite': { grade: '6e', prerequisites: ['hg-prehistoire'] },
  'hg-empire-romain': { grade: '6e', prerequisites: ['hg-antiquite'] },
  'hg-reperes': { grade: '6e', prerequisites: [] },
  'hg-habiter': { grade: '6e', prerequisites: ['hg-reperes'] },
  'ang-vocabulaire': { grade: '6e', prerequisites: [] },
  'ang-nombres': { grade: '6e', prerequisites: [] },
  'ang-grammaire': { grade: '6e', prerequisites: ['ang-vocabulaire'] },
  // 5e (les chapitres rejoignent leur vraie matière)
  '5e-relatifs': { grade: '5e', subject: 'maths', prerequisites: ['math-calcul'] },
  '5e-calculs-triangles': { grade: '5e', subject: 'maths', prerequisites: ['math-geometrie', 'math-calcul'] },
  '5e-passe-compose': { grade: '5e', subject: 'francais', prerequisites: ['conj-present', 'conj-imparfait-ps'] },
  '5e-preterit': { grade: '5e', subject: 'anglais', prerequisites: ['ang-grammaire'] },
  '5e-moyen-age': { grade: '5e', subject: 'histoire-geo', prerequisites: ['hg-empire-romain'] },
};
