// 1re (spécialité mathématiques) – Le second degré : discriminant, racines, forme canonique.
import { pick, randInt, buildChoices, fmt } from '../../core/utils.js';
import { tex, texP, poly } from '../math-tex.js';

const nz = (rng, a, b) => { let v = 0; while (v === 0) v = randInt(rng, a, b); return v; };

function genDiscriminant(rng, level) {
  const a = level === 1 ? pick(rng, [1, 2]) : nz(rng, -3, 4), b = randInt(rng, -8, 8), c = randInt(rng, -9, 9);
  const d = b * b - 4 * a * c;
  return {
    type: 'trous', notion: 'Calculer le discriminant',
    question: `Calcule le discriminant de $${poly([a, b, c])}$.`, text: '$\\Delta$ = ___', answers: [[fmt(d)]],
    hint: '$\\Delta = b^2 - 4ac$, en repérant bien $a$, $b$ et $c$ (avec leurs signes).',
    explanation: `$\\Delta = ${tex(d)}$.`,
    steps: [`On identifie $a = ${tex(a)}$, $b = ${tex(b)}$, $c = ${tex(c)}$.`, `$\\Delta = b^2 - 4ac = ${texP(b)}^2 - 4 \\times ${texP(a)} \\times ${texP(c)}$.`, `$\\Delta = ${tex(b * b)} ${4 * a * c >= 0 ? '-' : '+'} ${tex(Math.abs(4 * a * c))} = ${tex(d)}$.`],
  };
}

function genRacines(rng) {
  let r1 = randInt(rng, -6, 5), r2 = randInt(rng, -5, 7); if (r1 === r2) r2 = r1 + 2;
  if (r1 > r2) [r1, r2] = [r2, r1];
  const a = pick(rng, [1, 1, 2, -1]);
  const b = -a * (r1 + r2), c = a * r1 * r2, d = b * b - 4 * a * c;
  return {
    type: 'trous', notion: 'Racines d’un trinôme',
    question: `Résous $${poly([a, b, c])} = 0$. Donne les deux solutions dans l’ordre croissant.`,
    text: '$x_1$ = ___ et $x_2$ = ___', answers: [[fmt(r1)], [fmt(r2)]],
    hint: 'Calcule $\\Delta$ ; s’il est positif : $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$.',
    explanation: `Les solutions sont $${tex(r1)}$ et $${tex(r2)}$.`,
    steps: [
      `$\\Delta = ${texP(b)}^2 - 4 \\times ${texP(a)} \\times ${texP(c)} = ${tex(d)} > 0$ : deux racines.`,
      `$\\sqrt{\\Delta} = ${tex(Math.sqrt(d))}$.`,
      `$x_1 = \\frac{${tex(-b)} - ${tex(Math.sqrt(d))}}{${tex(2 * a)}}$ et $x_2 = \\frac{${tex(-b)} + ${tex(Math.sqrt(d))}}{${tex(2 * a)}}$.`,
      `Dans l’ordre croissant : $${tex(r1)}$ et $${tex(r2)}$.`,
    ],
  };
}

function genNombreRacines(rng) {
  const a = nz(rng, -3, 3), b = randInt(rng, -6, 6);
  const target = pick(rng, ['pos', 'nul', 'neg']);
  // On choisit c pour obtenir le signe voulu de Δ.
  let c;
  if (target === 'nul' && b % 2 === 0 && (b * b) % (4 * a) === 0) c = (b * b) / (4 * a);
  else c = target === 'neg' ? Math.ceil((b * b) / (4 * a) + Math.sign(a) * 1) : Math.floor((b * b) / (4 * a) - Math.sign(a) * 2);
  const d = b * b - 4 * a * c;
  const good = d > 0 ? 'deux solutions' : d === 0 ? 'une seule solution' : 'aucune solution réelle';
  const { choices, answer } = buildChoices(rng, good, ['deux solutions', 'une seule solution', 'aucune solution réelle'], 3);
  return {
    type: 'qcm', notion: 'Signe du discriminant',
    question: `Combien de solutions réelles a l’équation $${poly([a, b, c])} = 0$ ?`, choices, answer,
    hint: 'Calcule $\\Delta$ et regarde son signe.',
    explanation: `$\\Delta = ${tex(d)}$ : ${good}.`,
    steps: [`$\\Delta = ${texP(b)}^2 - 4 \\times ${texP(a)} \\times ${texP(c)} = ${tex(d)}$.`, d > 0 ? '$\\Delta > 0$ : deux solutions.' : d === 0 ? '$\\Delta = 0$ : une solution (double).' : '$\\Delta < 0$ : aucune solution réelle.'],
  };
}

function genSommet(rng) {
  const a = nz(rng, -3, 3), alpha = randInt(rng, -5, 5), beta = randInt(rng, -8, 8);
  const b = -2 * a * alpha, c = a * alpha * alpha + beta;
  return {
    type: 'trous', notion: 'Sommet de la parabole',
    question: `Donne les coordonnées du sommet de la parabole d’équation $y = ${poly([a, b, c])}$.`,
    text: '$S$( ___ ; ___ )', answers: [[fmt(alpha)], [fmt(beta)]],
    hint: 'Abscisse du sommet : $\\alpha = -\\frac{b}{2a}$ ; ordonnée : $\\beta = f(\\alpha)$.',
    explanation: `$S(${tex(alpha)} ; ${tex(beta)})$ ; forme canonique $f(x) = ${tex(a)}(x ${alpha < 0 ? '+' : '-'} ${tex(Math.abs(alpha))})^2 ${beta < 0 ? '-' : '+'} ${tex(Math.abs(beta))}$.`,
    steps: [`$\\alpha = -\\frac{b}{2a} = -\\frac{${tex(b)}}{${tex(2 * a)}} = ${tex(alpha)}$.`, `$\\beta = f(${tex(alpha)}) = ${tex(beta)}$.`, `Le sommet est $S(${tex(alpha)} ; ${tex(beta)})$ ; la parabole est tournée vers le ${a > 0 ? 'haut ($a > 0$)' : 'bas ($a < 0$)'}.`],
  };
}

export default {
  id: 'l1-second-degre',
  subject: 'maths',
  subjectName: 'Spécialité mathématiques',
  grade: '1re',
  track: 'specialite',
  prerequisites: ['l2-fonctions-ref', 'm4-equations'],
  domain: 'Algèbre',
  title: 'Le second degré',
  emoji: '🏹',
  color: '#d63031',
  summary: 'Première, spécialité : trinôme $ax^2 + bx + c$, discriminant, racines, forme canonique et parabole.',
  lesson: {
    intro: 'Un **trinôme du second degré** s’écrit $f(x) = ax^2 + bx + c$ avec $a \\ne 0$. Sa courbe est une **parabole**.',
    rules: [
      { title: 'Le discriminant', text: '$\\Delta = b^2 - 4ac$. Son signe donne le nombre de solutions de $ax^2 + bx + c = 0$.', examples: ['$x^2 - 5x + 6$ : $\\Delta = 25 - 24 = 1$'] },
      { title: 'Les solutions', text: 'Si $\\Delta > 0$ : $x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a}$ et $x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$. Si $\\Delta = 0$ : $x_0 = -\\frac{b}{2a}$. Si $\\Delta < 0$ : aucune solution réelle.', examples: ['$x^2 - 5x + 6 = 0$ ⇔ $x = 2$ ou $x = 3$'] },
      { title: 'Forme canonique et sommet', text: '$f(x) = a(x - \\alpha)^2 + \\beta$ avec $\\alpha = -\\frac{b}{2a}$ et $\\beta = f(\\alpha)$. Le sommet de la parabole est $S(\\alpha ; \\beta)$.', examples: ['$x^2 - 4x + 1 = (x - 2)^2 - 3$, sommet $S(2 ; -3)$'] },
      { title: 'Signe du trinôme', text: '$f(x)$ est du signe de $a$, sauf entre les racines (quand elles existent).', examples: [] },
    ],
    pitfalls: ['Dans $\\Delta = b^2 - 4ac$, $b^2$ est toujours positif : $(-3)^2 = 9$.', 'Ne pas oublier le $2a$ au dénominateur de la formule des racines.'],
    tip: 'Avant tout calcul, cherche une racine évidente (0, 1, −1, 2…) : on peut alors factoriser plus vite.',
  },
  generators: [genDiscriminant, genRacines, genRacines, genNombreRacines, genSommet],
};
