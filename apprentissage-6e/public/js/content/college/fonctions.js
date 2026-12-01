// 3e – Mathématiques : notion de fonction, fonctions linéaires et affines.
import { randInt, buildChoices, fmt, pick } from '../../core/utils.js';
import { tex, signed } from '../math-tex.js';

const nz = (rng, a, b) => { let v = 0; while (v === 0) v = randInt(rng, a, b); return v; };
const affine = (a, b) => `${a === 1 ? '' : a === -1 ? '-' : tex(a)}x${b ? ' ' + signed(b) : ''}`;

function genImage(rng, level) {
  const a = nz(rng, -5, 6), b = level === 1 ? randInt(rng, 0, 9) : nz(rng, -9, 9), x = randInt(rng, -6, 8);
  const r = a * x + b;
  return {
    type: 'trous', notion: 'Calculer une image',
    question: `On considère la fonction $f : x \\mapsto ${affine(a, b)}$. Calcule l’image de ${fmt(x)}.`,
    text: `$f(${tex(x)})$ = ___`, answers: [[fmt(r)]],
    hint: 'Remplace x par le nombre dans l’expression, puis calcule.',
    explanation: `$f(${tex(x)}) = ${tex(r)}$.`,
    steps: [`On remplace $x$ par ${fmt(x)} : $f(${tex(x)}) = ${tex(a)} \\times ${x < 0 ? `(${x})` : x} ${b ? signed(b) : ''}$.`, `$f(${tex(x)}) = ${tex(a * x)} ${b ? signed(b) : ''} = ${tex(r)}$.`],
  };
}

function genAntecedent(rng) {
  const a = nz(rng, -5, 6), b = nz(rng, -9, 9), x = randInt(rng, -6, 8), y = a * x + b;
  return {
    type: 'trous', notion: 'Trouver un antécédent',
    question: `Pour $f(x) = ${affine(a, b)}$, trouve l’antécédent de ${fmt(y)}.`,
    text: '$x$ = ___', answers: [[fmt(x)]],
    hint: `Résous l’équation $f(x) = ${tex(y)}$.`,
    explanation: `$x = ${tex(x)}$ car $f(${tex(x)}) = ${tex(y)}$.`,
    steps: [`On résout $${affine(a, b)} = ${tex(y)}$.`, `$${tex(a)}x = ${tex(y)} ${b > 0 ? '-' : '+'} ${Math.abs(b)} = ${tex(y - b)}$.`, `$x = \\frac{${tex(y - b)}}{${tex(a)}} = ${tex(x)}$.`],
  };
}

function genCoefficient(rng) {
  const a = nz(rng, -4, 5), b = randInt(rng, -6, 6), x1 = randInt(rng, -3, 2), x2 = x1 + randInt(rng, 1, 4);
  const y1 = a * x1 + b, y2 = a * x2 + b;
  return {
    type: 'trous', notion: 'Coefficient directeur',
    question: `Une fonction affine $f$ vérifie $f(${tex(x1)}) = ${tex(y1)}$ et $f(${tex(x2)}) = ${tex(y2)}$. Calcule son coefficient directeur $a$.`,
    text: '$a$ = ___', answers: [[fmt(a)]],
    hint: 'Taux de variation : $a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$.',
    explanation: `$a = ${tex(a)}$.`,
    steps: [`$a = \\frac{f(${tex(x2)}) - f(${tex(x1)})}{${tex(x2)} - ${x1 < 0 ? `(${x1})` : x1}}$.`, `$a = \\frac{${tex(y2 - y1)}}{${tex(x2 - x1)}} = ${tex(a)}$.`],
  };
}

function genNature(rng) {
  const items = [
    { f: `${pick(rng, [2, 3, -4, 5])}x`, n: 'linéaire' },
    { f: affine(pick(rng, [2, -3, 4]), pick(rng, [1, -5, 7])), n: 'affine (non linéaire)' },
    { f: 'x^2 + 1', n: 'ni linéaire ni affine' },
    { f: `${pick(rng, [3, -2, 6])}`, n: 'affine (constante)' },
  ];
  const it = pick(rng, items);
  const { choices, answer } = buildChoices(rng, it.n, ['linéaire', 'affine (non linéaire)', 'ni linéaire ni affine', 'affine (constante)'], 4);
  return {
    type: 'qcm', notion: 'Reconnaître une fonction', question: `La fonction $f(x) = ${it.f}$ est…`, choices, answer,
    hint: 'Linéaire : $ax$. Affine : $ax + b$. Un $x^2$ n’est ni l’un ni l’autre.',
    explanation: `$f(x) = ${it.f}$ est ${it.n}.`,
    steps: ['Une fonction **linéaire** s’écrit $f(x) = ax$ ; une fonction **affine** s’écrit $f(x) = ax + b$ (une linéaire est un cas particulier avec $b = 0$, une constante avec $a = 0$).', `Ici $f(x) = ${it.f}$ : elle est ${it.n}.`],
  };
}

export default {
  id: 'm3-fonctions',
  subject: 'maths',
  subjectName: 'Mathématiques',
  grade: '3e',
  track: 'tronc-commun',
  prerequisites: ['m4-equations', 'math-proportionnalite'],
  domain: 'Organisation et gestion de données, fonctions',
  title: 'Fonctions linéaires et affines',
  emoji: '📈',
  color: '#e17055',
  summary: 'Programme de 3e : image, antécédent, fonctions linéaires et affines, coefficient directeur.',
  lesson: {
    intro: 'Une **fonction** associe à chaque nombre $x$ un unique nombre noté $f(x)$, appelé **image** de $x$.',
    rules: [
      { title: 'Image et antécédent', text: 'Si $f(3) = 7$ : 7 est l’**image** de 3, et 3 est **un antécédent** de 7.', examples: ['$f(x) = 2x + 1$ : $f(3) = 7$'] },
      { title: 'Fonction linéaire', text: '$f(x) = ax$ : elle modélise une situation de **proportionnalité** ; sa courbe est une droite passant par l’origine.', examples: ['$f(x) = 1{,}2x$ (prix avec une hausse de 20 %)'] },
      { title: 'Fonction affine', text: '$f(x) = ax + b$ : sa courbe est une droite. $a$ est le **coefficient directeur**, $b$ l’**ordonnée à l’origine**.', examples: ['$a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$'] },
    ],
    pitfalls: ['L’image se calcule (on remplace $x$), l’antécédent se cherche (on résout une équation).', 'Une fonction linéaire est aussi affine (avec $b = 0$).'],
    tip: 'Image → calcul direct ; antécédent → équation. Écris toujours la phrase réponse.',
  },
  generators: [genImage, genImage, genAntecedent, genCoefficient, genNature],
};
