// Terminale (spécialité mathématiques) – Limites de fonctions.
import { pick, randInt, buildChoices, fmt, round } from '../../core/utils.js';
import { tex, poly } from '../math-tex.js';

const nz = (rng, a, b) => { let v = 0; while (v === 0) v = randInt(rng, a, b); return v; };

function genPolynome(rng) {
  const a = nz(rng, -4, 4), b = randInt(rng, -9, 9), c = randInt(rng, -9, 9);
  const at = pick(rng, ['+', '-']);
  const deg = pick(rng, [2, 3]);
  const coefs = deg === 2 ? [a, b, c] : [a, 0, b, c];
  const positive = deg === 2 ? a > 0 : (at === '+') === (a > 0);
  const good = positive ? '$+\\infty$' : '$-\\infty$';
  const { choices, answer } = buildChoices(rng, good, ['$+\\infty$', '$-\\infty$', '$0$', `$${tex(a)}$`], 4);
  return {
    type: 'qcm', notion: 'Limite d’un polynôme',
    question: `Quelle est la limite de $f(x) = ${poly(coefs)}$ quand $x$ tend vers $${at}\\infty$ ?`, choices, answer,
    hint: 'En l’infini, un polynôme a la même limite que son terme de plus haut degré.',
    explanation: `Même limite que $${tex(a)}x^${deg}$ : ${good}.`,
    steps: [`En $${at}\\infty$, $f(x)$ se comporte comme son terme dominant $${tex(a)}x^${deg}$.`, `$x^${deg}$ tend vers ${deg === 2 || at === '+' ? '$+\\infty$' : '$-\\infty$'} ; multiplié par $${tex(a)}$ : ${good}.`],
  };
}

function genRationnelle(rng) {
  const a = nz(rng, -6, 6), c = pick(rng, [1, 2, 4, 5]), b = randInt(rng, -9, 9), d = randInt(rng, 1, 9);
  const r = round(a / c, 4);
  return {
    type: 'trous', notion: 'Limite d’une fonction rationnelle',
    question: `Calcule $\\lim_{x \\to +\\infty} \\frac{${poly([a, b])}}{${poly([c, d])}}$.`, text: 'Limite = ___', answers: [[fmt(r)]],
    hint: 'Factorise par $x$ au numérateur et au dénominateur : seuls les termes de plus haut degré comptent.',
    explanation: `La limite vaut $\\frac{${tex(a)}}{${tex(c)}} = ${tex(r)}$.`,
    steps: [`On factorise : $\\frac{x(${tex(a)} + \\frac{${tex(b)}}{x})}{x(${tex(c)} + \\frac{${tex(d)}}{x})} = \\frac{${tex(a)} + \\frac{${tex(b)}}{x}}{${tex(c)} + \\frac{${tex(d)}}{x}}$.`, '$\\frac{k}{x}$ tend vers 0 quand $x$ tend vers $+\\infty$.', `Donc la limite vaut $\\frac{${tex(a)}}{${tex(c)}} = ${tex(r)}$.`],
  };
}

function genUsuelles(rng) {
  const items = [
    { q: '\\lim_{x \\to +\\infty} \\frac{1}{x}', a: '0', w: ['+\\infty', '1', '-\\infty'] },
    { q: '\\lim_{x \\to 0^+} \\frac{1}{x}', a: '+\\infty', w: ['0', '-\\infty', '1'] },
    { q: '\\lim_{x \\to +\\infty} e^x', a: '+\\infty', w: ['0', '1', 'e'] },
    { q: '\\lim_{x \\to -\\infty} e^x', a: '0', w: ['-\\infty', '1', '+\\infty'] },
    { q: '\\lim_{x \\to +\\infty} \\sqrt{x}', a: '+\\infty', w: ['0', '1', 'x'] },
    { q: '\\lim_{x \\to 0^+} \\ln x', a: '-\\infty', w: ['0', '+\\infty', '1'] },
  ];
  const it = pick(rng, items);
  const { choices, answer } = buildChoices(rng, `$${it.a}$`, it.w.map((w) => `$${w}$`), 4);
  return {
    type: 'qcm', notion: 'Limites usuelles', question: `Que vaut $${it.q}$ ?`, choices, answer,
    hint: 'Pense à la courbe de la fonction de référence.', explanation: `$${it.q} = ${it.a}$.`,
    steps: [`Limite de référence du cours : $${it.q} = ${it.a}$.`],
  };
}

function genFormeIndeterminee(rng) {
  const items = [
    { s: '« $+\\infty - \\infty$ » est une forme indéterminée.', v: true, e: 'On ne peut pas conclure directement : il faut transformer l’expression (factoriser).' },
    { s: '« $\\frac{1}{+\\infty}$ » est une forme indéterminée.', v: false, e: '$\\frac{1}{x}$ tend vers 0 quand $x$ tend vers $+\\infty$ : ce n’est pas une forme indéterminée.' },
    { s: '« $0 \\times \\infty$ » est une forme indéterminée.', v: true, e: 'Le résultat dépend des fonctions : il faut lever l’indétermination.' },
    { s: '« $+\\infty + \\infty$ » est une forme indéterminée.', v: false, e: 'La somme de deux quantités qui tendent vers $+\\infty$ tend vers $+\\infty$.' },
  ];
  const it = pick(rng, items);
  const other = pick(rng, items.filter((x) => x !== it));
  const justifications = rng() < 0.5 ? [it.e, other.e] : [other.e, it.e];
  return {
    type: 'vraifaux', notion: 'Formes indéterminées', question: 'Vrai ou faux ? Puis choisis la bonne justification.',
    statement: it.s, answer: it.v, justifications, justificationAnswer: justifications.indexOf(it.e),
    hint: 'Les 4 formes indéterminées : $\\infty - \\infty$, $0 \\times \\infty$, $\\frac{\\infty}{\\infty}$, $\\frac{0}{0}$.', explanation: it.e, steps: [it.e],
  };
}

export default {
  id: 'lt-limites',
  subject: 'maths',
  subjectName: 'Spécialité mathématiques',
  grade: 'Tle',
  track: 'specialite',
  prerequisites: ['l1-derivation', 'l1-suites'],
  domain: 'Analyse',
  title: 'Limites de fonctions',
  emoji: '♾️',
  color: '#2d3436',
  summary: 'Terminale, spécialité : limites usuelles, opérations, formes indéterminées, limites de polynômes et de fonctions rationnelles.',
  lesson: {
    intro: 'La **limite** décrit le comportement de $f(x)$ quand $x$ devient très grand (ou s’approche d’une valeur) : la courbe se rapproche-t-elle d’une valeur, monte-t-elle sans fin ?',
    rules: [
      { title: 'Limites usuelles', text: '$\\lim_{x \\to +\\infty} \\frac{1}{x} = 0$ ; $\\lim_{x \\to +\\infty} x^n = +\\infty$ ; $\\lim_{x \\to +\\infty} e^x = +\\infty$ ; $\\lim_{x \\to -\\infty} e^x = 0$.', examples: [] },
      { title: 'Polynômes et fonctions rationnelles', text: 'En $\\pm\\infty$, un polynôme a la limite de son terme de plus haut degré ; une fraction rationnelle, celle du quotient des termes de plus haut degré.', examples: ['$\\lim_{x \\to +\\infty} \\frac{3x + 1}{x - 2} = 3$'] },
      { title: 'Formes indéterminées', text: '$\\infty - \\infty$, $0 \\times \\infty$, $\\frac{\\infty}{\\infty}$, $\\frac{0}{0}$ : on transforme l’expression (factorisation, quantité conjuguée…).', examples: [] },
      { title: 'Asymptotes', text: 'Si $\\lim_{x \\to +\\infty} f(x) = \\ell$, la droite $y = \\ell$ est asymptote horizontale ; si $\\lim_{x \\to a} f(x) = \\pm\\infty$, la droite $x = a$ est asymptote verticale.', examples: [] },
    ],
    pitfalls: ['$\\frac{\\infty}{\\infty}$ ne vaut pas 1 : c’est une forme indéterminée.', 'En $-\\infty$, $x^3$ tend vers $-\\infty$ mais $x^2$ vers $+\\infty$.'],
    tip: 'Réflexe en l’infini : « je factorise par le terme le plus fort ».',
  },
  generators: [genPolynome, genRationnelle, genRationnelle, genUsuelles, genFormeIndeterminee],
};
