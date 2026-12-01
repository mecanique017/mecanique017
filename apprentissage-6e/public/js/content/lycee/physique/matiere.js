// 2nde – Physique-chimie : constitution de la matière (atome, ion, quantité de matière).
import { bankGenerators } from '../../bank.js';
import { pick, randInt, fmt } from '../../../core/utils.js';
import { calcul } from '../outils.js';

// Atomes courants : symbole, nom, Z (protons), A (nombre de masse de l'isotope le plus courant).
const ATOMES = [
  ['H', 'hydrogène', 1, 1], ['C', 'carbone', 6, 12], ['N', 'azote', 7, 14], ['O', 'oxygène', 8, 16], ['Na', 'sodium', 11, 23],
  ['Mg', 'magnésium', 12, 24], ['Al', 'aluminium', 13, 27], ['Cl', 'chlore', 17, 35], ['Ca', 'calcium', 20, 40], ['Fe', 'fer', 26, 56], ['Cu', 'cuivre', 29, 63],
];
// Espèces chimiques et masses molaires (g/mol).
// [nom avec article partitif, M] : « de dioxygène », « d’eau »…
const ESPECES = [['d’eau (H₂O)', 18], ['de dioxygène (O₂)', 32], ['de dioxyde de carbone (CO₂)', 44], ['de chlorure de sodium (NaCl)', 58.5], ['de glucose (C₆H₁₂O₆)', 180], ['de carbone (C)', 12], ['de fer (Fe)', 56]];

function genNoyau(rng, level) {
  const [sym, nom, Z, A] = pick(rng, ATOMES);
  const ask = level === 1 ? pick(rng, ['neutrons', 'electrons']) : pick(rng, ['neutrons', 'electrons', 'nucleons']);
  const value = ask === 'neutrons' ? A - Z : ask === 'electrons' ? Z : A;
  const label = { neutrons: 'Nombre de neutrons N', electrons: 'Nombre d’électrons', nucleons: 'Nombre de nucléons A' }[ask];
  return calcul({
    notion: 'Structure de l’atome', question: `L’atome ${/^[aeiouyhé]/i.test(nom) ? 'd’' : 'de '}${nom} (${sym}) a pour numéro atomique Z = ${Z} et pour nombre de masse A = ${A}. ${ask === 'electrons' ? 'L’atome est électriquement neutre.' : ''}`,
    label, value,
    hint: 'Z = nombre de protons ; A = nombre de nucléons (protons + neutrons) ; un atome neutre a autant d’électrons que de protons.',
    explanation: ask === 'neutrons' ? `N = A − Z = ${A} − ${Z} = ${A - Z}.` : ask === 'electrons' ? `Atome neutre : autant d’électrons que de protons, soit ${Z}.` : `A = ${A} nucléons (${Z} protons + ${A - Z} neutrons).`,
  });
}
function genMole(rng, level) {
  const [nom, M] = pick(rng, ESPECES);
  // On ne garde que les quantités dont la masse s'écrit exactement avec au plus 2 décimales (pas d'arrondi caché).
  const ns = (level === 1 ? [0.5, 1, 2, 3] : [0.1, 0.2, 0.25, 0.5, 1.5, 2, 4]).filter((x) => Math.abs(Math.round(x * M * 100) - x * M * 100) < 1e-9);
  const n = pick(rng, ns);
  const m = Math.round(n * M * 100) / 100;
  if (level === 3 && rng() < 0.5) {
    return calcul({ notion: 'Quantité de matière', question: `On veut ${fmt(n)} mol ${nom}. Masse molaire : M = ${fmt(M)} g/mol. Quelle masse faut-il peser ?`, label: 'm', value: m, unit: 'g',
      hint: 'n = m / M, donc m = n × M.', explanation: `m = n × M = ${fmt(n)} × ${fmt(M)} = ${fmt(m)} g.` });
  }
  return calcul({ notion: 'Quantité de matière', question: `Un échantillon ${nom} a une masse m = ${fmt(m)} g. Masse molaire : M = ${fmt(M)} g/mol. Calcule la quantité de matière n.`, label: 'n', value: n, unit: 'mol',
    hint: 'n = m / M (m en g, M en g/mol, n en mol).', explanation: `n = m / M = ${fmt(m)} / ${fmt(M)} = ${fmt(n)} mol.` });
}
function genIon(rng) {
  const ions = [['Na⁺', 'sodium', 11, 10], ['Mg²⁺', 'magnésium', 12, 10], ['Cl⁻', 'chlorure', 17, 18], ['Ca²⁺', 'calcium', 20, 18], ['O²⁻', 'oxyde', 8, 10], ['Al³⁺', 'aluminium', 13, 10]];
  const [f, nom, Z, e] = pick(rng, ions);
  return calcul({ notion: 'Ions', question: `L’ion ${nom} ${f} provient d’un atome de numéro atomique Z = ${Z}. Combien d’électrons possède-t-il ?`, label: 'Nombre d’électrons', value: e,
    hint: 'Un ion positif a PERDU des électrons, un ion négatif en a GAGNÉ. La charge indique combien.', explanation: `${f} : ${Z} protons et ${e} électrons (charge ${Z - e > 0 ? '+' : '−'}${Math.abs(Z - e)}).` });
}

export default {
  id: 'pc-matiere', subject: 'physique-chimie', subjectName: 'Physique-chimie', grade: '2nde', track: 'tronc-commun', prerequisites: ['sci-matiere'],
  domain: 'Constitution de la matière', title: 'L’atome et la mole', emoji: '⚛️', color: '#8e44ad',
  summary: 'Structure de l’atome (noyau, protons, neutrons, électrons), notation A et Z, ions, quantité de matière et masse molaire (n = m / M), constante d’Avogadro.',
  lesson: {
    intro: 'Toute la matière est faite d’**atomes**. Pour compter des quantités immenses d’entités, les chimistes utilisent la **mole**.',
    rules: [
      { title: 'L’atome', text: 'Un atome est formé d’un **noyau** (protons chargés +, neutrons neutres) et d’**électrons** (chargés −). **Z** = nombre de protons (numéro atomique), **A** = nombre de nucléons. Nombre de neutrons : $N = A - Z$. Un atome est **neutre** : autant d’électrons que de protons.', examples: ['Carbone : Z = 6, A = 12 → 6 protons, 6 neutrons, 6 électrons.'] },
      { title: 'Les ions', text: 'Un **ion** est un atome (ou groupe d’atomes) qui a **perdu** (ion positif, cation) ou **gagné** (ion négatif, anion) un ou plusieurs électrons.', examples: ['Na⁺ : 11 protons, 10 électrons ; Cl⁻ : 17 protons, 18 électrons.'] },
      { title: 'La mole', text: 'Une **mole** contient $N_A = 6{,}02 \\times 10^{23}$ entités (constante d’**Avogadro**). Quantité de matière : $n = \\dfrac{N}{N_A}$.', examples: [] },
      { title: 'Masse molaire', text: 'La **masse molaire** M (g/mol) est la masse d’une mole. On a $n = \\dfrac{m}{M}$ (n en mol, m en g).', examples: ['36 g d’eau (M = 18 g/mol) : n = 36 / 18 = 2 mol.'] },
    ],
    pitfalls: ['A n’est pas le nombre de neutrons : N = A − Z.', 'Un ion positif a perdu des électrons (il ne gagne pas de protons !).', 'Dans n = m/M, la masse doit être en grammes.'],
    tip: 'Moyen mnémotechnique : « A comme Accumulation de nucléons, Z comme Zéro neutron compté ».',
  },
  generators: [genNoyau, genMole, genIon, ...bankGenerators({
    notion: 'Constitution de la matière',
    qcm: [
      { q: 'Que contient le noyau d’un atome ?', a: 'des protons et des neutrons', d: ['des électrons seulement', 'des protons et des électrons', 'des molécules'], e: 'Les électrons sont autour du noyau.' },
      { q: 'Que représente Z ?', a: 'le nombre de protons', d: ['le nombre de neutrons', 'le nombre de nucléons', 'la masse de l’atome'], e: 'Z est le numéro atomique : il identifie l’élément chimique.' },
      { q: 'Combien vaut la constante d’Avogadro ?', a: '6,02 × 10²³ mol⁻¹', d: ['3,00 × 10⁸ mol⁻¹', '9,8 mol⁻¹', '1,6 × 10⁻¹⁹ mol⁻¹'], e: 'Une mole contient environ 6,02 × 10²³ entités.' },
      { q: 'Quelle est l’unité de la quantité de matière ?', a: 'la mole (mol)', d: ['le gramme (g)', 'le litre (L)', 'le joule (J)'], e: 'La quantité de matière n s’exprime en mol.' },
      { q: 'Un cation est…', a: 'un ion positif (il a perdu des électrons)', d: ['un ion négatif', 'un atome neutre', 'une molécule'], e: 'Cation = ion positif ; anion = ion négatif.' },
    ],
    vf: [
      { s: 'Un atome neutre possède autant d’électrons que de protons.', v: true, e: 'Les charges + des protons compensent les charges − des électrons.' },
      { s: 'Le nombre de masse A est égal au nombre de neutrons.', v: false, e: 'A est le nombre de nucléons (protons + neutrons).' },
      { s: 'Deux isotopes ont le même nombre de protons mais pas le même nombre de neutrons.', v: true, e: 'Exemple : carbone 12 et carbone 14.', l: 2 },
      { s: 'L’ion Cl⁻ a perdu un électron.', v: false, e: 'Il en a gagné un : il a une charge négative.' },
    ],
  })],
};
