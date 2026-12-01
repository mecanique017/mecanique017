// 2nde (tronc commun) – Mathématiques : fonctions de référence (carré, inverse, racine carrée, cube).
import { pick, randInt, buildChoices, fmt, round } from '../../core/utils.js';
import { tex } from '../math-tex.js';

function genImages(rng, level) {
  const f = pick(rng, level === 1 ? ['carre', 'racine'] : ['carre', 'inverse', 'racine', 'cube']);
  const x = f === 'racine' ? pick(rng, [4, 9, 16, 25, 36, 49, 64, 81, 100]) : f === 'inverse' ? pick(rng, [-4, -2, 2, 4, 5, 10, 0.5]) : randInt(rng, -6, 6);
  const [expr, r] = f === 'carre' ? [`${x < 0 ? `(${x})` : x}^2`, x * x] : f === 'cube' ? [`${x < 0 ? `(${x})` : x}^3`, x ** 3] : f === 'racine' ? [`\\sqrt{${x}}`, Math.sqrt(x)] : [`\\frac{1}{${tex(x)}}`, round(1 / x, 4)];
  const names = { carre: 'carré', inverse: 'inverse', racine: 'racine carrée', cube: 'cube' };
  return {
    type: 'trous', notion: `Fonction ${names[f]}`,
    question: `Avec la fonction ${names[f]}, calcule l’image de ${fmt(x)}.`, text: `$${expr}$ = ___`, answers: [[fmt(r)]],
    hint: f === 'inverse' ? 'L’inverse de $x$ est $\\frac{1}{x}$.' : f === 'racine' ? 'Cherche le nombre positif dont le carré vaut ce nombre.' : 'Attention au signe d’un nombre négatif élevé à une puissance.',
    explanation: `$${expr} = ${tex(r)}$.`,
    steps: [`On applique la fonction ${names[f]} à ${fmt(x)} : $${expr} = ${tex(r)}$.`],
  };
}

function genEquationCarre(rng) {
  const k = pick(rng, [4, 9, 16, 25, 36, 49]), r = Math.sqrt(k);
  const neg = rng() < 0.25;
  const good = neg ? '$S = \\varnothing$' : `$S = \\{-${r} ; ${r}\\}$`;
  const { choices, answer } = buildChoices(rng, good, [`$S = \\{${r}\\}$`, `$S = \\{-${r} ; ${r}\\}$`, `$S = \\{${k / 2}\\}$`, '$S = \\varnothing$', `$S = \\{-${r}\\}$`].filter((c) => c !== good), 4);
  return {
    type: 'qcm', notion: 'Équation x² = k',
    question: `Résous dans $\\mathbb{R}$ l’équation $x^2 = ${neg ? -k : k}$.`, choices, answer,
    hint: 'Un carré est toujours positif ou nul. Si $k > 0$, il y a DEUX solutions opposées.',
    explanation: neg ? 'Un carré ne peut pas être négatif : aucune solution.' : `$x^2 = ${k}$ ⇔ $x = ${r}$ ou $x = -${r}$.`,
    steps: neg ? [`Pour tout réel $x$, $x^2 \\ge 0$.`, `Donc $x^2 = -${k}$ n’a pas de solution : ${good}.`] : [`$x^2 = ${k}$ ⇔ $x = \\sqrt{${k}}$ ou $x = -\\sqrt{${k}}$.`, `Donc ${good}.`],
  };
}

function genVariations(rng) {
  const items = [
    { q: 'Sur $[0 ; +\\infty[$, la fonction carré est…', a: 'croissante', e: 'Si $0 \\le a < b$ alors $a^2 < b^2$ : la fonction carré est croissante sur $[0 ; +\\infty[$.' },
    { q: 'Sur $]-\\infty ; 0]$, la fonction carré est…', a: 'décroissante', e: 'Sur les négatifs, plus $x$ augmente, plus $x^2$ diminue (ex. $(-3)^2 = 9 > (-1)^2 = 1$).' },
    { q: 'Sur $]0 ; +\\infty[$, la fonction inverse est…', a: 'décroissante', e: 'Plus $x$ est grand, plus $\\frac{1}{x}$ est petit : décroissante sur $]0 ; +\\infty[$.' },
    { q: 'Sur $[0 ; +\\infty[$, la fonction racine carrée est…', a: 'croissante', e: 'Si $0 \\le a < b$ alors $\\sqrt{a} < \\sqrt{b}$.' },
    { q: 'Sur $\\mathbb{R}$, la fonction cube est…', a: 'croissante', e: 'La fonction cube est croissante sur tout $\\mathbb{R}$.' },
  ];
  const it = pick(rng, items);
  const { choices, answer } = buildChoices(rng, it.a, ['croissante', 'décroissante', 'constante'], 3);
  return { type: 'qcm', notion: 'Sens de variation', question: it.q, choices, answer, hint: 'Teste avec deux valeurs : 1 et 2 par exemple.', explanation: it.e, steps: [it.e] };
}

function genComparer(rng) {
  const a = round(randInt(rng, 11, 39) / 10, 1), b = round(a + randInt(rng, 1, 9) / 10, 1);
  return {
    type: 'vraifaux', notion: 'Comparer avec une fonction de référence',
    question: 'Vrai ou faux ? Puis choisis la bonne justification.',
    statement: `$\\frac{1}{${tex(a)}} < \\frac{1}{${tex(b)}}$`, answer: false,
    justifications: [`La fonction inverse est décroissante sur $]0 ; +\\infty[$ : comme $${tex(a)} < ${tex(b)}$, on a $\\frac{1}{${tex(a)}} > \\frac{1}{${tex(b)}}$.`, 'La fonction inverse est croissante, donc l’ordre est conservé.'],
    justificationAnswer: 0,
    hint: 'Quel est le sens de variation de la fonction inverse sur les positifs ?',
    explanation: `Décroissante : l’ordre est inversé, $\\frac{1}{${tex(a)}} > \\frac{1}{${tex(b)}}$.`,
    steps: [`$0 < ${tex(a)} < ${tex(b)}$.`, 'La fonction inverse est décroissante sur $]0 ; +\\infty[$, elle inverse l’ordre.', `Donc $\\frac{1}{${tex(a)}} > \\frac{1}{${tex(b)}}$ : l’affirmation est fausse.`],
  };
}

export default {
  id: 'l2-fonctions-ref',
  subject: 'maths',
  subjectName: 'Mathématiques',
  grade: '2nde',
  track: 'tronc-commun',
  prerequisites: ['m3-fonctions', 'm4-puissances'],
  domain: 'Fonctions',
  title: 'Fonctions de référence',
  emoji: '〰️',
  color: '#0984e3',
  summary: 'Seconde : fonctions carré, inverse, racine carrée et cube ; images, variations, équation $x^2 = k$.',
  lesson: {
    intro: 'Quatre fonctions servent de **modèles** à toutes les autres. Connaître leur courbe et leurs variations permet de comparer des nombres sans calculatrice.',
    rules: [
      { title: 'Fonction carré', text: '$f(x) = x^2$, définie sur $\\mathbb{R}$, décroissante sur $]-\\infty ; 0]$ et croissante sur $[0 ; +\\infty[$. Courbe : une parabole.', examples: ['$(-3)^2 = 9$', '$x^2 = 25$ ⇔ $x = 5$ ou $x = -5$'] },
      { title: 'Fonction inverse', text: '$f(x) = \\frac{1}{x}$, définie sur $\\mathbb{R}^*$ (pas en 0), décroissante sur $]-\\infty ; 0[$ et sur $]0 ; +\\infty[$. Courbe : une hyperbole.', examples: ['$\\frac{1}{4} = 0{,}25$'] },
      { title: 'Fonction racine carrée', text: '$f(x) = \\sqrt{x}$, définie sur $[0 ; +\\infty[$, croissante.', examples: ['$\\sqrt{49} = 7$'] },
      { title: 'Fonction cube', text: '$f(x) = x^3$, définie et croissante sur $\\mathbb{R}$.', examples: ['$(-2)^3 = -8$'] },
    ],
    pitfalls: ['$x^2 = 9$ a DEUX solutions : 3 et $-3$.', 'On ne divise jamais par 0 : la fonction inverse n’existe pas en 0.', 'Une fonction décroissante **inverse** l’ordre.'],
    tip: 'Dessine la courbe à main levée avant de répondre : elle donne immédiatement le sens de variation.',
  },
  generators: [genImages, genImages, genEquationCarre, genVariations, genComparer],
};
