// Registre des matières et des chapitres.
// Pour ajouter une matière : créer un dossier (ex. ./maths/), des chapitres au même format,
// puis les déclarer dans SUBJECTS ci-dessous.
import classes from './francais/classes-grammaticales.js';
import fonctions from './francais/fonctions.js';
import accordsGN from './francais/accords-gn.js';
import accordSV from './francais/accord-sujet-verbe.js';
import { present, futur, imparfaitPasseSimple } from './francais/conjugaison.js';
import homophones from './francais/homophones.js';
import vocabulaire from './francais/vocabulaire.js';
import figures from './francais/figures-de-style.js';
import lecture from './francais/lecture.js';
import dictees from './francais/dictees.js';
import mNombres from './maths/nombres.js';
import mCalcul from './maths/calcul.js';
import mFractions from './maths/fractions.js';
import mProp from './maths/proportionnalite.js';
import mGrandeurs from './maths/grandeurs.js';
import mGeometrie from './maths/geometrie.js';
import sMatiere from './sciences/matiere.js';
import sVivant from './sciences/vivant.js';
import sEnergie from './sciences/energie.js';
import sTerre from './sciences/terre.js';
import sTechno from './sciences/technologie.js';
import hPrehistoire from './histoire-geo/prehistoire.js';
import hAntiquite from './histoire-geo/antiquite.js';
import hEmpire from './histoire-geo/empire-romain.js';
import gHabiter from './histoire-geo/habiter.js';
import gReperes from './histoire-geo/reperes.js';
import aVocab from './anglais/vocabulaire.js';
import aGrammaire from './anglais/grammaire.js';
import aNombres from './anglais/nombres-dates.js';
import c5Relatifs from './5e/relatifs.js';
import c5Calculs from './5e/calculs-triangles.js';
import c5PasseCompose from './5e/passe-compose.js';
import c5Preterit from './5e/preterit.js';
import c5MoyenAge from './5e/moyen-age.js';
import m4Puissances from './college/puissances.js';
import m4Equations from './college/equations.js';
import m4Pythagore from './college/pythagore.js';
import m3Fonctions from './college/fonctions.js';
import l2Fonctions from './lycee/fonctions-reference.js';
import l1SecondDegre from './lycee/second-degre.js';
import l1Derivation from './lycee/derivation.js';
import l1Suites from './lycee/suites.js';
import ltLimites from './lycee/limites.js';
import { META } from './graph-meta.js';
import { CIVISME_SUBJECT } from './civisme/index.js';
import { CULTURE_SUBJECT } from './culture/index.js';
import pcMatiere from './lycee/physique/matiere.js';
import pcMouvement from './lycee/physique/mouvement.js';
import pcEnergie from './lycee/physique/energie.js';
import pcNewton from './lycee/physique/newton.js';
import svtCellule from './lycee/svt/cellule.js';
import svtBiodiversite from './lycee/svt/biodiversite.js';
import svtGenetique from './lycee/svt/genetique.js';
import svtMeiose from './lycee/svt/meiose.js';
import hRenaissance from './lycee/histoire/renaissance.js';
import hRevolution from './lycee/histoire/revolution.js';
import hGuerre14 from './lycee/histoire/guerre14.js';
import hGuerre39 from './lycee/histoire/guerre39.js';
import hGuerreFroide from './lycee/histoire/guerre-froide.js';
import { addExtraBanks } from './banques-plus/index.js';
// Physique-chimie et SVT du collège (6e → 3e) et compléments de lycée.
import pc6Melanges from './pc/melanges.js';
import pc5Circuits from './pc/circuits.js';
import pc4Reactions from './pc/atomes-reactions.js';
import pc4LumiereSon from './pc/lumiere-son.js';
import pc3Electricite from './pc/electricite.js';
import pc3Gravitation from './pc/gravitation.js';
import pc1Ondes from './pc/ondes.js';
import pcTleAcides from './pc/acides-bases.js';
import svt6Nutrition from './svt/nutrition.js';
import svt5Respiration from './svt/respiration.js';
import svt4Geologie from './svt/geologie.js';
import svt4Nerveux from './svt/systeme-nerveux.js';
import svt3Immunite from './svt/immunite.js';
import svt3Ecosystemes from './svt/ecosystemes.js';
import svt1Lithosphere from './svt/lithosphere.js';
import svtTleClimat from './svt/climat.js';

// --- Niveaux scolaires (collège → lycée) -----------------------------------------------
export const GRADES = [
  { id: '6e', cycle: 'college', label: '6e', order: 0 },
  { id: '5e', cycle: 'college', label: '5e', order: 1 },
  { id: '4e', cycle: 'college', label: '4e', order: 2 },
  { id: '3e', cycle: 'college', label: '3e', order: 3 },
  { id: '2nde', cycle: 'lycee', label: 'Seconde', order: 4 },
  { id: '1re', cycle: 'lycee', label: 'Première', order: 5 },
  { id: 'Tle', cycle: 'lycee', label: 'Terminale', order: 6 },
];
export const CYCLES = [{ id: 'college', label: 'Collège' }, { id: 'lycee', label: 'Lycée' }];
export const gradeInfo = (id) => GRADES.find((g) => g.id === id) || GRADES[0];
/** Matières annoncées pour la suite (affichées « bientôt » au lycée). */
export const UPCOMING_SUBJECTS = [
  { name: 'SES', emoji: '📊' }, { name: 'Philosophie', emoji: '🦉' },
];

export const SUBJECTS = [
  {
    id: 'francais',
    name: 'Français',
    emoji: '🇫🇷',
    color: '#7c5cff',
    domains: ['Grammaire', 'Orthographe', 'Conjugaison', 'Vocabulaire', 'Lecture'],
    chapters: [classes, fonctions, accordsGN, accordSV, present, imparfaitPasseSimple, futur, homophones, vocabulaire, figures, lecture, dictees, c5PasseCompose],
  },
  {
    id: 'maths',
    name: 'Maths',
    emoji: '📐',
    color: '#0984e3',
    domains: ['Nombres et calculs', 'Grandeurs et mesures', 'Espace et géométrie', 'Organisation et gestion de données, fonctions', 'Fonctions', 'Algèbre', 'Analyse'],
    chapters: [mNombres, mCalcul, mFractions, mProp, mGrandeurs, mGeometrie, c5Relatifs, c5Calculs, m4Puissances, m4Equations, m4Pythagore, m3Fonctions, l2Fonctions, l1SecondDegre, l1Derivation, l1Suites, ltLimites],
  },
  {
    id: 'sciences',
    name: 'Sciences',
    emoji: '🔬',
    color: '#00b894',
    domains: ['Matière et énergie', 'Le vivant', 'La planète Terre', 'Technologie'],
    chapters: [sMatiere, sEnergie, sVivant, sTerre, sTechno],
  },
  {
    id: 'histoire-geo',
    name: 'Histoire-Géo',
    emoji: '🏛️',
    color: '#b9770e',
    domains: ['Histoire', 'Géographie'],
    chapters: [hPrehistoire, hAntiquite, hEmpire, gReperes, gHabiter, c5MoyenAge, hRenaissance, hRevolution, hGuerre14, hGuerre39, hGuerreFroide],
  },
  {
    id: 'anglais',
    name: 'Anglais',
    emoji: '🇬🇧',
    color: '#e74c3c',
    domains: ['Vocabulaire', 'Grammaire'],
    chapters: [aVocab, aNombres, aGrammaire, c5Preterit],
  },
  // Physique-chimie et SVT : de la 6e à la Terminale (la matière « Sciences » garde la 6e « Sciences et technologie »).
  {
    id: 'physique-chimie',
    name: 'Physique-chimie',
    emoji: '⚗️',
    color: '#8e44ad',
    domains: ['Constitution de la matière', 'Électricité', 'Des signaux pour observer et communiquer', 'Mouvement et interactions', 'Énergie', 'Ondes et signaux', 'Constitution et transformations de la matière'],
    chapters: [pc6Melanges, pc5Circuits, pc4Reactions, pc4LumiereSon, pc3Electricite, pc3Gravitation, pcMatiere, pcMouvement, pcEnergie, pc1Ondes, pcNewton, pcTleAcides],
  },
  {
    id: 'svt',
    name: 'SVT',
    emoji: '🧬',
    color: '#27ae60',
    domains: ['Le vivant et son évolution', 'Le corps humain et la santé', 'La planète Terre', 'Écosystèmes et environnement', 'Génétique', 'La Terre, la vie et l’organisation du vivant', 'Enjeux planétaires contemporains'],
    chapters: [svt6Nutrition, svt5Respiration, svt4Geologie, svt4Nerveux, svt3Immunite, svt3Ecosystemes, svtCellule, svtBiodiversite, svtGenetique, svt1Lithosphere, svtMeiose, svtTleClimat],
  },
  // Civisme : vivre ensemble, valeurs de la République, respect de la diversité, relations, citoyenneté numérique.
  CIVISME_SUBJECT,
  // Culture générale : repères sur le monde, la France, les arts, les sciences, le sport et la nature.
  CULTURE_SUBJECT,
];

// Les chapitres de français n'ont pas de subjectName : on le complète.
SUBJECTS[0].chapters.forEach((c) => { c.subjectName = c.subjectName || 'Français'; });
// Graphe de connaissances : classe, voie (tronc commun / spécialité) et prérequis de chaque chapitre.
for (const subject of SUBJECTS) {
  for (const c of subject.chapters) {
    const m = META[c.id] || {};
    c.subject = m.subject || subject.id;
    c.grade = c.grade || m.grade || '6e';
    c.track = c.track || 'tronc-commun';
    c.prerequisites = c.prerequisites || m.prerequisites || [];
  }
}
// Questions supplémentaires (variété) pour les chapitres aux banques les plus courtes.
addExtraBanks(SUBJECTS.flatMap((x) => x.chapters));

export const subjectOf = (chapter) => SUBJECTS.find((s) => s.id === chapter.subject) || null;

// Matières proposées pour les modules créés par l'IA (extension à d'autres disciplines de 6e).
export const AI_SUBJECTS = ['Français', 'Mathématiques', 'Histoire-Géographie', 'Sciences et technologie', 'Physique-chimie', 'SVT', 'Anglais', 'Enseignement moral et civique'];

export const DOMAIN_ORDER = [...new Set(SUBJECTS.flatMap((s) => s.domains)), 'Mes modules'];

export const BUILTIN_CHAPTERS = SUBJECTS.flatMap((s) => s.chapters);
