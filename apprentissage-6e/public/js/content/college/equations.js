// 4e – Mathématiques : calcul littéral et équations du premier degré.
import { pick, randInt, buildChoices, fmt } from '../../core/utils.js';
import { tex, signed } from '../math-tex.js';

const nz = (rng, a, b) => { let v = 0; while (v === 0) v = randInt(rng, a, b); return v; };

function genSimple(rng, level) {
  // a x + b = c, solution entière
  const x = randInt(rng, -9, 12);
  const a = level === 1 ? randInt(rng, 2, 6) : nz(rng, -7, 9);
  const b = nz(rng, -15, 15);
  const c = a * x + b;
  const eq = `${a === 1 ? '' : a === -1 ? '-' : a}x ${signed(b)} = ${tex(c)}`;
  return {
    type: 'trous', notion: 'Équation ax + b = c',
    question: 'Résous l’équation.', text: `$${eq}$ donc $x$ = ___`, answers: [[fmt(x)]],
    hint: `Isole d’abord le terme en x en ${b > 0 ? 'soustrayant' : 'ajoutant'} ${Math.abs(b)} des deux côtés, puis divise par ${a}.`,
    explanation: `La solution est $x = ${tex(x)}$.`,
    steps: [
      `On ${b > 0 ? 'soustrait' : 'ajoute'} ${Math.abs(b)} aux deux membres : $${a === 1 ? '' : a === -1 ? '-' : a}x = ${tex(c)} ${b > 0 ? '-' : '+'} ${Math.abs(b)} = ${tex(c - b)}$.`,
      `On divise les deux membres par $${tex(a)}$ : $x = \\frac{${tex(c - b)}}{${tex(a)}} = ${tex(x)}$.`,
      `Vérification : $${tex(a)} \\times ${x < 0 ? `(${x})` : x} ${signed(b)} = ${tex(c)}$ ✔.`,
    ],
  };
}

function genDeuxMembres(rng) {
  // a x + b = c x + d
  const x = randInt(rng, -8, 10);
  const a = randInt(rng, 3, 9);
  let c = randInt(rng, 1, 7); if (c === a) c = a - 1;
  const b = nz(rng, -12, 12);
  const d = (a - c) * x + b;
  return {
    type: 'trous', notion: 'Équation avec x des deux côtés',
    question: 'Résous l’équation.', text: `$${a}x ${signed(b)} = ${c === 1 ? '' : c}x ${signed(d)}$ donc $x$ = ___`, answers: [[fmt(x)]],
    hint: 'Regroupe les x d’un côté (soustrais le plus petit terme en x), les nombres de l’autre.',
    explanation: `La solution est $x = ${tex(x)}$.`,
    steps: [
      `On soustrait $${c === 1 ? '' : c}x$ aux deux membres : $${a - c === 1 ? '' : a - c}x ${signed(b)} = ${tex(d)}$.`,
      `On ${b > 0 ? 'soustrait' : 'ajoute'} ${Math.abs(b)} : $${a - c === 1 ? '' : a - c}x = ${tex(d - b)}$.`,
      `On divise par ${a - c} : $x = ${tex(x)}$.`,
    ],
  };
}

function genDevelopper(rng, level) {
  const k = nz(rng, level === 1 ? 2 : -6, 6), a = randInt(rng, 1, 5), b = nz(rng, -9, 9);
  const good = `$${k * a === 1 ? '' : k * a === -1 ? '-' : tex(k * a)}x ${signed(k * b)}$`;
  const { choices, answer } = buildChoices(rng, good, [
    `$${tex(k * a)}x ${signed(b)}$`, `$${tex(a)}x ${signed(k * b)}$`, `$${tex(k + a)}x ${signed(k + b)}$`, `$${tex(k * a)}x ${signed(-k * b)}$`,
  ], 4);
  return {
    type: 'qcm', notion: 'Développer (distributivité)',
    question: `Développe $${texK(k)}(${a === 1 ? '' : a}x ${signed(b)})$.`, choices, answer,
    hint: 'Distributivité : $k(a + b) = k \\times a + k \\times b$. Multiplie CHAQUE terme de la parenthèse.',
    explanation: `$${texK(k)}(${a === 1 ? '' : a}x ${signed(b)}) = ${good.slice(1, -1)}$.`,
    steps: [`On multiplie ${tex(k)} par chaque terme : $${tex(k)} \\times ${a === 1 ? '' : a}x = ${tex(k * a)}x$ et $${tex(k)} \\times ${b < 0 ? `(${b})` : b} = ${tex(k * b)}$.`, `Résultat : ${good}.`],
  };
}
const texK = (k) => (k === -1 ? '-' : tex(k));

function genSolutionQcm(rng) {
  const x = randInt(rng, -5, 6), a = randInt(rng, 2, 5), b = nz(rng, -10, 10), c = a * x + b;
  const { choices, answer } = buildChoices(rng, fmt(x), [fmt(x + 1), fmt(-x || 2), fmt(c - b), fmt(x - 2)], 4);
  return {
    type: 'qcm', notion: 'Tester une solution',
    question: `Quel nombre est solution de $${a}x ${signed(b)} = ${tex(c)}$ ?`, choices, answer,
    hint: 'Remplace x par chaque proposition et calcule : la bonne donne exactement le membre de droite.',
    explanation: `Pour $x = ${tex(x)}$ : $${a} \\times ${x < 0 ? `(${x})` : x} ${signed(b)} = ${tex(c)}$.`,
    steps: [`On teste $x = ${tex(x)}$ : $${a} \\times ${x < 0 ? `(${x})` : x} ${signed(b)} = ${tex(a * x)} ${signed(b)} = ${tex(c)}$ ✔.`],
  };
}

export default {
  id: 'm4-equations',
  subject: 'maths',
  subjectName: 'Mathématiques',
  grade: '4e',
  track: 'tronc-commun',
  prerequisites: ['5e-relatifs', '5e-calculs-triangles'],
  domain: 'Nombres et calculs',
  title: 'Calcul littéral et équations',
  emoji: '⚖️',
  color: '#6c5ce7',
  summary: 'Programme de 4e : développer avec la distributivité, résoudre une équation du premier degré.',
  lesson: {
    intro: 'Une **équation** est une égalité avec une inconnue (souvent $x$). La **résoudre**, c’est trouver la ou les valeurs de $x$ qui rendent l’égalité vraie.',
    rules: [
      { title: 'Distributivité', text: '$k(a + b) = ka + kb$ et $k(a - b) = ka - kb$.', examples: ['$3(2x + 5) = 6x + 15$', '$-2(x - 4) = -2x + 8$'] },
      { title: 'Règle de l’équilibre', text: 'On peut **ajouter ou soustraire** le même nombre aux deux membres, et **multiplier ou diviser** par le même nombre non nul.', examples: ['$x + 7 = 12$ donc $x = 12 - 7 = 5$', '$3x = 18$ donc $x = \\frac{18}{3} = 6$'] },
      { title: 'Méthode', text: '1) Regrouper les termes en $x$ d’un côté, les nombres de l’autre. 2) Diviser par le coefficient de $x$. 3) Vérifier.', examples: ['$5x - 3 = 2x + 9$ ⇒ $3x = 12$ ⇒ $x = 4$'] },
    ],
    pitfalls: ['Quand un terme « change de côté », c’est qu’on a fait la même opération des deux côtés : son signe s’inverse.', 'Dans $-2(x - 4)$, le signe moins se distribue aussi : $+8$, pas $-8$.'],
    tip: 'Vérifie TOUJOURS ta solution en la remplaçant dans l’équation de départ.',
  },
  generators: [genSimple, genSimple, genDeuxMembres, genDevelopper, genSolutionQcm],
};
