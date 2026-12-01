// 4e – Mathématiques : le théorème de Pythagore (calculer une longueur, prouver qu'un triangle est rectangle).
import { pick, randInt, buildChoices, fmt } from '../../core/utils.js';
import { tex } from '../math-tex.js';

const TRIPLES = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29], [12, 16, 20]];

// Noms de triangles variés (le premier sommet porte l'angle droit).
const NAMES = ['ABC', 'DEF', 'MNP', 'RST', 'IJK', 'UVW', 'EFG', 'KLM'];

function genHypotenuse(rng, level) {
  const [a, b, c] = pick(rng, TRIPLES);
  const k = pick(rng, level === 1 ? [1, 2] : [1, 2, 3, 4]);
  const [A, B, C] = [a * k, b * k, c * k];
  const [P, Q, R] = pick(rng, NAMES);
  return {
    type: 'trous', notion: 'Calculer l’hypoténuse',
    question: `Le triangle ${P}${Q}${R} est rectangle en ${P}, avec ${P}${Q} = ${A} cm et ${P}${R} = ${B} cm. Calcule ${Q}${R}.`,
    text: `${Q}${R} = ___ cm`, answers: [[fmt(C)]],
    figure: { kind: 'righttriangle', a: A, b: B, unit: 'cm' },
    hint: `L’hypoténuse est le côté opposé à l’angle droit : $${Q}${R}^2 = ${P}${Q}^2 + ${P}${R}^2$.`,
    explanation: `$${Q}${R} = \\sqrt{${A * A + B * B}} = ${C}$ cm.`,
    steps: [
      `Le triangle est rectangle en ${P}, donc d’après le théorème de Pythagore : $${Q}${R}^2 = ${P}${Q}^2 + ${P}${R}^2$.`,
      `$${Q}${R}^2 = ${A}^2 + ${B}^2 = ${A * A} + ${B * B} = ${A * A + B * B}$.`,
      `$${Q}${R} = \\sqrt{${A * A + B * B}} = ${C}$ cm (une longueur est positive).`,
    ],
  };
}

function genCote(rng) {
  const [a0, b0, c0] = pick(rng, TRIPLES);
  const k = pick(rng, [1, 2, 3]);
  const [a, b, c] = [a0 * k, b0 * k, c0 * k];
  const [P, Q, R] = pick(rng, NAMES);
  return {
    type: 'trous', notion: 'Calculer un côté de l’angle droit',
    question: `Le triangle ${P}${Q}${R} est rectangle en ${P}, avec ${Q}${R} = ${c} cm (hypoténuse) et ${P}${Q} = ${a} cm. Calcule ${P}${R}.`,
    text: `${P}${R} = ___ cm`, answers: [[fmt(b)]],
    hint: `Pythagore : $${Q}${R}^2 = ${P}${Q}^2 + ${P}${R}^2$, donc $${P}${R}^2 = ${Q}${R}^2 - ${P}${Q}^2$.`,
    explanation: `$${P}${R} = \\sqrt{${c * c - a * a}} = ${b}$ cm.`,
    steps: [
      `Rectangle en ${P} : $${Q}${R}^2 = ${P}${Q}^2 + ${P}${R}^2$.`,
      `Donc $${P}${R}^2 = ${c}^2 - ${a}^2 = ${c * c} - ${a * a} = ${c * c - a * a}$.`,
      `$${P}${R} = \\sqrt{${c * c - a * a}} = ${b}$ cm.`,
    ],
  };
}

function genReciproque(rng) {
  const [a, b, c] = pick(rng, TRIPLES);
  const rect = rng() < 0.5;
  const C = rect ? c : c + 1;
  return {
    type: 'vraifaux', notion: 'Réciproque de Pythagore',
    question: 'Vrai ou faux ? Puis choisis la bonne justification.',
    statement: `Un triangle de côtés ${a} cm, ${b} cm et ${C} cm est rectangle.`,
    answer: rect,
    justifications: [`$${C}^2 = ${C * C}$ et $${a}^2 + ${b}^2 = ${a * a + b * b}$ : ${rect ? 'égalité vérifiée' : 'les deux résultats sont différents'}.`, 'Un triangle est rectangle quand ses trois côtés sont des nombres entiers.'],
    justificationAnswer: 0,
    hint: 'Compare le carré du plus grand côté à la somme des carrés des deux autres.',
    explanation: rect ? `$${C}^2 = ${a}^2 + ${b}^2$ : d’après la réciproque du théorème de Pythagore, le triangle est rectangle.` : `$${C}^2 \\ne ${a}^2 + ${b}^2$ : le triangle n’est pas rectangle.`,
    steps: [
      `Le plus grand côté mesure ${C} cm : $${C}^2 = ${C * C}$.`,
      `Somme des carrés des deux autres : $${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${a * a + b * b}$.`,
      rect ? 'Les deux résultats sont égaux : d’après la réciproque de Pythagore, le triangle est rectangle.' : 'Les résultats sont différents : le triangle n’est pas rectangle (contraposée de Pythagore).',
    ],
  };
}

function genHypoQcm(rng) {
  const good = 'le côté opposé à l’angle droit';
  const { choices, answer } = buildChoices(rng, good, ['le plus petit côté', 'un des côtés de l’angle droit', 'la hauteur du triangle'], 4);
  return {
    type: 'qcm', notion: 'Vocabulaire', question: 'Dans un triangle rectangle, l’hypoténuse est…', choices, answer,
    hint: 'C’est aussi le plus grand côté.', explanation: 'L’hypoténuse est le côté opposé à l’angle droit ; c’est le plus long des trois côtés.',
  };
}

export default {
  id: 'm4-pythagore',
  subject: 'maths',
  subjectName: 'Mathématiques',
  grade: '4e',
  track: 'tronc-commun',
  prerequisites: ['m4-puissances', 'math-geometrie'],
  domain: 'Espace et géométrie',
  title: 'Le théorème de Pythagore',
  emoji: '📐',
  color: '#00b894',
  summary: 'Programme de 4e : calculer une longueur dans un triangle rectangle, démontrer qu’un triangle est (ou n’est pas) rectangle.',
  lesson: {
    intro: 'Dans un triangle **rectangle**, les longueurs des côtés sont liées par une relation célèbre.',
    rules: [
      { title: 'Le théorème', text: 'Si ABC est rectangle en A, alors $BC^2 = AB^2 + AC^2$ ($BC$ est l’**hypoténuse**, le côté opposé à l’angle droit).', examples: ['AB = 3, AC = 4 : $BC^2 = 9 + 16 = 25$ donc $BC = 5$'] },
      { title: 'Calculer un côté de l’angle droit', text: 'On isole : $AB^2 = BC^2 - AC^2$, puis on prend la racine carrée.', examples: ['$BC = 13$, $AC = 12$ : $AB^2 = 169 - 144 = 25$, $AB = 5$'] },
      { title: 'La réciproque', text: 'Si $BC^2 = AB^2 + AC^2$ (BC plus grand côté), alors ABC est rectangle en A. Sinon, il ne l’est pas.', examples: ['6, 8, 10 : $100 = 36 + 64$ → rectangle'] },
    ],
    pitfalls: ['L’hypoténuse est seule de son côté de l’égalité : $BC^2 = AB^2 + AC^2$.', '$\\sqrt{9 + 16} \\ne 3 + 4$ : on calcule d’abord la somme, puis la racine.'],
    tip: 'Rédaction type : « Le triangle … est rectangle en …, donc d’après le théorème de Pythagore : … »',
  },
  generators: [genHypotenuse, genHypotenuse, genCote, genReciproque, genHypoQcm],
};
