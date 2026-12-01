// 1re (spécialité mathématiques) – Les suites arithmétiques et géométriques.
import { pick, randInt, buildChoices, fmt } from '../../core/utils.js';
import { tex, signed } from '../math-tex.js';

function genArithmetique(rng, level) {
  const u0 = randInt(rng, -10, 20), r = pick(rng, [-4, -3, -2, 2, 3, 5, 7]), n = randInt(rng, 5, level === 1 ? 10 : 50);
  return {
    type: 'trous', notion: 'Terme d’une suite arithmétique',
    question: `$(u_n)$ est arithmétique de premier terme $u_0 = ${tex(u0)}$ et de raison $r = ${tex(r)}$. Calcule $u_{${n}}$.`,
    text: `$u_{${n}}$ = ___`, answers: [[fmt(u0 + n * r)]],
    hint: 'Formule explicite : $u_n = u_0 + nr$.',
    explanation: `$u_{${n}} = ${tex(u0 + n * r)}$.`,
    steps: [`Suite arithmétique : $u_n = u_0 + nr$.`, `$u_{${n}} = ${tex(u0)} + ${n} \\times ${r < 0 ? `(${r})` : r} = ${tex(u0)} ${signed(n * r)} = ${tex(u0 + n * r)}$.`],
  };
}

function genGeometrique(rng) {
  const u0 = pick(rng, [1, 2, 3, 5, -2]), q = pick(rng, [2, 3, -2, 0.5]), n = randInt(rng, 2, q === 3 ? 5 : 7);
  const r = u0 * q ** n;
  return {
    type: 'trous', notion: 'Terme d’une suite géométrique',
    question: `$(v_n)$ est géométrique de premier terme $v_0 = ${tex(u0)}$ et de raison $q = ${tex(q)}$. Calcule $v_{${n}}$.`,
    text: `$v_{${n}}$ = ___`, answers: [[fmt(r, 6)]],
    hint: 'Formule explicite : $v_n = v_0 \\times q^n$.',
    explanation: `$v_{${n}} = ${tex(r)}$.`,
    steps: [`Suite géométrique : $v_n = v_0 \\times q^n$.`, `$v_{${n}} = ${tex(u0)} \\times ${q < 0 ? `(${tex(q)})` : tex(q)}^{${n}} = ${tex(u0)} \\times ${tex(q ** n)} = ${tex(r)}$.`],
  };
}

function genNature(rng) {
  const kind = pick(rng, ['arith', 'geo', 'aucune']);
  const a = randInt(rng, 1, 6), step = pick(rng, [2, 3, 4]);
  const terms = kind === 'arith' ? [0, 1, 2, 3].map((i) => a + i * step) : kind === 'geo' ? [0, 1, 2, 3].map((i) => a * step ** i) : [a, a + 1, a + 3, a + 7];
  const good = kind === 'arith' ? `arithmétique de raison ${step}` : kind === 'geo' ? `géométrique de raison ${step}` : 'ni arithmétique ni géométrique';
  const { choices, answer } = buildChoices(rng, good, [`arithmétique de raison ${step}`, `géométrique de raison ${step}`, 'ni arithmétique ni géométrique', `arithmétique de raison ${step + 1}`], 4);
  return {
    type: 'qcm', notion: 'Reconnaître une suite',
    question: `Les premiers termes d’une suite sont ${terms.join(' ; ')}. Cette suite semble…`, choices, answer,
    hint: 'Calcule les différences entre termes consécutifs, puis les quotients.',
    explanation: `Elle semble ${good}.`,
    steps: [`Différences : ${terms.slice(1).map((t, i) => t - terms[i]).join(' ; ')}.`, `Quotients : ${terms.slice(1).map((t, i) => fmt(t / terms[i], 2)).join(' ; ')}.`, `Conclusion : ${good}.`],
  };
}

function genSomme(rng) {
  const n = pick(rng, [10, 20, 50, 100]);
  const s = (n * (n + 1)) / 2;
  return {
    type: 'trous', notion: 'Somme de termes',
    question: `Calcule $1 + 2 + 3 + \\dots + ${n}$.`, text: 'Somme = ___', answers: [[fmt(s)]],
    hint: 'Formule : $1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$.',
    explanation: `$\\frac{${n} \\times ${n + 1}}{2} = ${tex(s)}$.`,
    steps: [`On utilise $1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$ avec $n = ${n}$.`, `$\\frac{${n} \\times ${n + 1}}{2} = ${tex(s)}$.`],
  };
}

export default {
  id: 'l1-suites',
  subject: 'maths',
  subjectName: 'Spécialité mathématiques',
  grade: '1re',
  track: 'specialite',
  prerequisites: ['l2-fonctions-ref', 'm4-puissances'],
  domain: 'Algèbre',
  title: 'Suites arithmétiques et géométriques',
  emoji: '🔢',
  color: '#00b894',
  summary: 'Première, spécialité : suites arithmétiques et géométriques, formules explicites, sommes de termes.',
  lesson: {
    intro: 'Une **suite** $(u_n)$ est une liste de nombres numérotés : $u_0$, $u_1$, $u_2$… On s’en sert pour modéliser une évolution étape par étape.',
    rules: [
      { title: 'Suite arithmétique', text: 'On ajoute toujours la même **raison** $r$ : $u_{n+1} = u_n + r$, et $u_n = u_0 + nr$.', examples: ['$u_0 = 5$, $r = 3$ : 5 ; 8 ; 11 ; 14…'] },
      { title: 'Suite géométrique', text: 'On multiplie toujours par la même **raison** $q$ : $v_{n+1} = q \\times v_n$, et $v_n = v_0 \\times q^n$.', examples: ['$v_0 = 2$, $q = 3$ : 2 ; 6 ; 18 ; 54…'] },
      { title: 'Sommes', text: '$1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$ ; $1 + q + \\dots + q^n = \\frac{1 - q^{n+1}}{1 - q}$ ($q \\ne 1$).', examples: ['$1 + 2 + \\dots + 100 = 5\\,050$'] },
    ],
    pitfalls: ['Arithmétique = on AJOUTE ; géométrique = on MULTIPLIE.', 'Si la suite commence à $u_1$ : $u_n = u_1 + (n - 1)r$.'],
    tip: 'Une augmentation de $t$ % chaque année est une suite géométrique de raison $1 + \\frac{t}{100}$.',
  },
  generators: [genArithmetique, genArithmetique, genGeometrique, genNature, genSomme],
};
