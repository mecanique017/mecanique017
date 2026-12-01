// 1re (spécialité mathématiques) – La dérivation : nombre dérivé, fonctions dérivées, tangente, variations.
import { pick, randInt, buildChoices, fmt } from '../../core/utils.js';
import { tex, texP, poly, polyAt } from '../math-tex.js';

const nz = (rng, a, b) => { let v = 0; while (v === 0) v = randInt(rng, a, b); return v; };
const derive = (coefs) => { const n = coefs.length - 1; return coefs.slice(0, -1).map((c, i) => c * (n - i)); };

function genNombreDerive(rng, level) {
  const coefs = level === 1 ? [nz(rng, -3, 4), randInt(rng, -6, 6), randInt(rng, -9, 9)] : [nz(rng, -2, 3), randInt(rng, -4, 4), randInt(rng, -6, 6), randInt(rng, -9, 9)];
  const d = derive(coefs), x = randInt(rng, -3, 3), r = polyAt(d, x);
  return {
    type: 'trous', notion: 'Nombre dérivé',
    question: `Soit $f(x) = ${poly(coefs)}$. Calcule $f'(${tex(x)})$.`, text: `$f'(${tex(x)})$ = ___`, answers: [[fmt(r)]],
    hint: 'Dérive d’abord : $(x^n)\' = nx^{n-1}$, puis remplace $x$ par la valeur.',
    explanation: `$f'(x) = ${poly(d)}$ donc $f'(${tex(x)}) = ${tex(r)}$.`,
    steps: [`On dérive terme à terme : $f'(x) = ${poly(d)}$.`, `On remplace $x$ par ${fmt(x)} : $f'(${tex(x)}) = ${tex(r)}$.`],
  };
}

function genDeriveeQcm(rng) {
  const items = [
    { f: 'x^3', d: '3x^2', w: ['x^2', '3x^3', '3x'] },
    { f: '\\frac{1}{x}', d: '-\\frac{1}{x^2}', w: ['\\frac{1}{x^2}', '\\ln x', '-\\frac{1}{x}'] },
    { f: '\\sqrt{x}', d: '\\frac{1}{2\\sqrt{x}}', w: ['2\\sqrt{x}', '\\frac{1}{\\sqrt{x}}', '\\frac{\\sqrt{x}}{2}'] },
    { f: '5x^2 - 3x', d: '10x - 3', w: ['5x - 3', '10x^2 - 3', '10x'] },
    { f: '7', d: '0', w: ['7', '7x', '1'] },
    { f: '4x + 1', d: '4', w: ['4x', '5', '1'] },
  ];
  const it = pick(rng, items);
  const { choices, answer } = buildChoices(rng, `$${it.d}$`, it.w.map((w) => `$${w}$`), 4);
  return {
    type: 'qcm', notion: 'Dérivées usuelles', question: `Quelle est la dérivée de $f(x) = ${it.f}$ ?`, choices, answer,
    hint: 'Formules : $(x^n)\' = nx^{n-1}$, $(\\frac{1}{x})\' = -\\frac{1}{x^2}$, $(\\sqrt{x})\' = \\frac{1}{2\\sqrt{x}}$, une constante a pour dérivée 0.',
    explanation: `$f'(x) = ${it.d}$.`, steps: [`On applique la formule du cours : $f'(x) = ${it.d}$.`],
  };
}

function genTangente(rng) {
  const coefs = [nz(rng, -2, 3), randInt(rng, -5, 5), randInt(rng, -6, 6)];
  const a = randInt(rng, -2, 3), d = derive(coefs);
  const m = polyAt(d, a), fa = polyAt(coefs, a), p = fa - m * a;
  return {
    type: 'trous', notion: 'Équation de tangente',
    question: `Soit $f(x) = ${poly(coefs)}$. L’équation de la tangente en $a = ${tex(a)}$ est $y = mx + p$. Donne $m$ et $p$.`,
    text: '$m$ = ___ et $p$ = ___', answers: [[fmt(m)], [fmt(p)]],
    hint: 'Tangente : $y = f\'(a)(x - a) + f(a)$. Le coefficient directeur est $f\'(a)$.',
    explanation: `$y = ${poly([m, p])}$.`,
    steps: [`$f'(x) = ${poly(d)}$ donc $f'(${tex(a)}) = ${tex(m)}$ et $f(${tex(a)}) = ${tex(fa)}$.`, `$y = f'(a)(x - a) + f(a) = ${tex(m)}(x - ${texP(a)}) + ${texP(fa)}$.`, `En développant : $y = ${poly([m, p])}$, donc $m = ${tex(m)}$ et $p = ${tex(p)}$.`],
  };
}

function genVariations(rng) {
  const a = nz(rng, -3, 3), alpha = randInt(rng, -4, 4);
  const b = -2 * a * alpha;
  const croissante = a > 0;
  return {
    type: 'vraifaux', notion: 'Dérivée et variations',
    question: 'Vrai ou faux ? Puis choisis la bonne justification.',
    statement: `La fonction $f(x) = ${poly([a, b, 1])}$ est croissante sur $[${alpha} ; +\\infty[$.`,
    answer: croissante,
    justifications: [`$f'(x) = ${poly([2 * a, b])}$ est ${croissante ? 'positive' : 'négative'} pour $x > ${alpha}$.`, 'Une fonction polynôme est toujours croissante.'],
    justificationAnswer: 0,
    hint: 'Étudie le signe de $f\'(x)$ : $f\' > 0$ ⇒ $f$ croissante.',
    explanation: `$f'(x) = ${poly([2 * a, b])}$ s’annule en ${alpha} et est ${croissante ? 'positive' : 'négative'} après : $f$ est ${croissante ? 'croissante' : 'décroissante'} sur $[${alpha} ; +\\infty[$.`,
    steps: [`$f'(x) = ${poly([2 * a, b])}$, qui s’annule en $x = ${alpha}$.`, `Pour $x > ${alpha}$, $f'(x)$ est du signe de $${2 * a}$ : ${croissante ? 'positive' : 'négative'}.`, `Donc $f$ est ${croissante ? 'croissante' : 'décroissante'} sur $[${alpha} ; +\\infty[$.`],
  };
}

export default {
  id: 'l1-derivation',
  subject: 'maths',
  subjectName: 'Spécialité mathématiques',
  grade: '1re',
  track: 'specialite',
  prerequisites: ['l2-fonctions-ref', 'l1-second-degre'],
  domain: 'Analyse',
  title: 'La dérivation',
  emoji: '📉',
  color: '#6c5ce7',
  summary: 'Première, spécialité : nombre dérivé, dérivées usuelles, équation de la tangente, lien entre signe de la dérivée et variations.',
  lesson: {
    intro: 'Le **nombre dérivé** $f\'(a)$ est la pente de la tangente à la courbe au point d’abscisse $a$ : il mesure la vitesse de variation de $f$.',
    rules: [
      { title: 'Dérivées usuelles', text: '$(k)\' = 0$ ; $(x)\' = 1$ ; $(x^n)\' = nx^{n-1}$ ; $(\\frac{1}{x})\' = -\\frac{1}{x^2}$ ; $(\\sqrt{x})\' = \\frac{1}{2\\sqrt{x}}$.', examples: ['$(x^4)\' = 4x^3$'] },
      { title: 'Opérations', text: '$(u + v)\' = u\' + v\'$ ; $(ku)\' = ku\'$ ; $(uv)\' = u\'v + uv\'$ ; $(\\frac{u}{v})\' = \\frac{u\'v - uv\'}{v^2}$.', examples: ['$(3x^2 - 5x)\' = 6x - 5$'] },
      { title: 'Tangente', text: 'Au point d’abscisse $a$ : $y = f\'(a)(x - a) + f(a)$.', examples: [] },
      { title: 'Variations', text: 'Si $f\' > 0$ sur un intervalle, $f$ y est croissante ; si $f\' < 0$, décroissante.', examples: [] },
    ],
    pitfalls: ['La dérivée d’une constante est 0 (pas la constante elle-même).', 'On ne confond pas $f(a)$ (une ordonnée) et $f\'(a)$ (une pente).'],
    tip: 'Pour étudier des variations : dériver, étudier le signe de $f\'$, dresser le tableau.',
  },
  generators: [genNombreDerive, genNombreDerive, genDeriveeQcm, genTangente, genVariations],
};
