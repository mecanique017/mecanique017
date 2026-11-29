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
import fMaths from './foot/maths-foot.js';
import fFrancais from './foot/francais-foot.js';
import fAnglais from './foot/anglais-foot.js';
import fSciences from './foot/sport-sante.js';
import fMonde from './foot/foot-monde.js';
import c5Relatifs from './5e/relatifs.js';
import c5Calculs from './5e/calculs-triangles.js';
import c5PasseCompose from './5e/passe-compose.js';
import c5Preterit from './5e/preterit.js';
import c5MoyenAge from './5e/moyen-age.js';

export const SUBJECTS = [
  {
    id: 'francais',
    name: 'Français',
    emoji: '🇫🇷',
    color: '#7c5cff',
    domains: ['Grammaire', 'Orthographe', 'Conjugaison', 'Vocabulaire', 'Lecture'],
    chapters: [classes, fonctions, accordsGN, accordSV, present, imparfaitPasseSimple, futur, homophones, vocabulaire, figures, lecture, dictees],
  },
  {
    id: 'maths',
    name: 'Maths',
    emoji: '📐',
    color: '#0984e3',
    domains: ['Nombres et calculs', 'Grandeurs et mesures', 'Espace et géométrie'],
    chapters: [mNombres, mCalcul, mFractions, mProp, mGrandeurs, mGeometrie],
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
    chapters: [hPrehistoire, hAntiquite, hEmpire, gReperes, gHabiter],
  },
  {
    id: 'anglais',
    name: 'Anglais',
    emoji: '🇬🇧',
    color: '#e74c3c',
    domains: ['Vocabulaire', 'Grammaire'],
    chapters: [aVocab, aNombres, aGrammaire],
  },
  {
    // Aperçu du programme de 5e (pour l'été et l'année suivante).
    id: '5e',
    name: '5e',
    emoji: '🎒',
    color: '#636e72',
    domains: ['Maths 5e', 'Français 5e', 'Anglais 5e', 'Histoire 5e'],
    chapters: [c5Relatifs, c5Calculs, c5PasseCompose, c5Preterit, c5MoyenAge],
  },
  {
    // Matière bonus visible uniquement en « mode foot » (réglage du profil).
    id: 'foot',
    name: 'Foot',
    emoji: '⚽',
    color: '#1e8e3e',
    onlyFoot: true,
    domains: ['Maths du foot', 'Français du foot', 'English football', 'Sciences du sport', 'Le foot dans le monde'],
    chapters: [fMaths, fFrancais, fAnglais, fSciences, fMonde],
  },
];

// Les chapitres de français n'ont pas de subjectName : on le complète.
SUBJECTS[0].chapters.forEach((c) => { c.subjectName = c.subjectName || 'Français'; });
export const subjectOf = (chapter) => SUBJECTS.find((s) => s.id === chapter.subject) || null;

// Matières proposées pour les modules créés par l'IA (extension à d'autres disciplines de 6e).
export const AI_SUBJECTS = ['Français', 'Mathématiques', 'Histoire-Géographie', 'Sciences et technologie', 'Anglais', 'Enseignement moral et civique'];

export const DOMAIN_ORDER = [...new Set(SUBJECTS.flatMap((s) => s.domains)), 'Mes modules'];

export const BUILTIN_CHAPTERS = SUBJECTS.flatMap((s) => s.chapters);
