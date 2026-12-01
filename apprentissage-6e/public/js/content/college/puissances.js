// 4e – Mathématiques : les puissances (exposants entiers, puissances de 10, écriture scientifique).
import { pick, randInt, buildChoices, round, fmt } from '../../core/utils.js';
import { tex } from '../math-tex.js';

function genValeur(rng, level) {
  const a = level === 1 ? randInt(rng, 2, 5) : pick(rng, [-3, -2, 2, 3, 4, 5]);
  const n = level === 1 ? randInt(rng, 2, 3) : randInt(rng, 2, 4);
  const r = a ** n;
  const base = a < 0 ? `(${a})` : `${a}`;
  const facteurs = Array(n).fill(base).join(' \\times ');
  return {
    type: 'trous', notion: 'Calculer une puissance',
    question: String.raw`Calcule la puissance.`, text: `$${base}^${n}$ = ___`, answers: [[fmt(r)]],
    hint: `L’exposant indique combien de fois on multiplie ${a < 0 ? 'le nombre (avec son signe)' : 'le nombre'} par lui-même.`,
    explanation: `$${base}^${n} = ${tex(r)}$.`,
    steps: [
      `On écrit le produit : $${base}^${n} = ${facteurs}$.`,
      a < 0 ? `Signe : ${n} facteurs négatifs, c’est un nombre ${n % 2 === 0 ? 'pair' : 'impair'} de facteurs, donc le résultat est ${n % 2 === 0 ? 'positif' : 'négatif'}.` : `On multiplie de proche en proche.`,
      `Résultat : $${base}^${n} = ${tex(r)}$.`,
    ],
  };
}

function genRegles(rng, level) {
  const a = pick(rng, [2, 3, 5, 7, 10]);
  const m = randInt(rng, 2, 6), n = randInt(rng, 2, 5);
  const kind = level === 1 ? 'produit' : pick(rng, ['produit', 'quotient', 'puissance']);
  const [expr, r, regle] = kind === 'produit'
    ? [`${a}^${m} \\times ${a}^${n}`, m + n, `$a^m \\times a^n = a^{m+n}$ : on additionne les exposants`]
    : kind === 'quotient'
      ? [`\\frac{${a}^{${m + n}}}{${a}^${n}}`, m, `$\\frac{a^m}{a^n} = a^{m-n}$ : on soustrait les exposants`]
      : [`(${a}^${m})^${n}`, m * n, `$(a^m)^n = a^{m \\times n}$ : on multiplie les exposants`];
  return {
    type: 'trous', notion: 'Règles de calcul sur les puissances',
    question: 'Complète l’exposant.', text: `$${expr} = ${a}$ puissance ___`, answers: [[String(r)]],
    hint: 'Même base : utilise la règle sur les exposants (addition, soustraction ou multiplication).',
    explanation: `$${expr} = ${a}^{${r}}$.`,
    steps: [`Règle : ${regle}.`, `Ici : $${expr} = ${a}^{${r}}$.`],
  };
}

function genPuiss10(rng, level) {
  const n = level === 1 ? randInt(rng, 1, 4) : randInt(rng, -4, 6);
  const r = round(10 ** n, 8);
  return {
    type: 'trous', notion: 'Puissances de 10',
    question: 'Écris ce nombre en écriture décimale.', text: `$10^{${n}}$ = ___`, answers: [[fmt(r, 8)]],
    hint: n >= 0 ? 'L’exposant positif donne le nombre de zéros après le 1.' : 'Exposant négatif : c’est l’inverse, $10^{-n} = \\frac{1}{10^n}$ ; le 1 est au n-ième rang après la virgule.',
    explanation: `$10^{${n}} = ${tex(r)}$.`,
    steps: n >= 0
      ? [`$10^{${n}}$ s’écrit avec un 1 suivi de ${n} zéro${n > 1 ? 's' : ''}.`, `Donc $10^{${n}} = ${tex(r)}$.`]
      : [`$10^{${n}} = \\frac{1}{10^{${-n}}}$.`, `Le chiffre 1 se place au ${-n === 1 ? '1er' : `${-n}e`} rang après la virgule.`, `Donc $10^{${n}} = ${tex(r)}$.`],
  };
}

function genScientifique(rng) {
  const mant = round(randInt(rng, 11, 98) / 10, 1);
  const n = pick(rng, [-3, -2, 2, 3, 4, 5]);
  const value = round(mant * 10 ** n, 8);
  const good = `$${tex(mant)} \\times 10^{${n}}$`;
  const { choices, answer } = buildChoices(rng, good, [
    `$${tex(mant * 10)} \\times 10^{${n - 1}}$`, `$${tex(mant)} \\times 10^{${n + 1}}$`, `$${tex(mant)} \\times 10^{${-n}}$`, `$${tex(round(mant / 10, 2))} \\times 10^{${n + 1}}$`,
  ], 4);
  return {
    type: 'qcm', notion: 'Écriture scientifique',
    question: `Quelle est l’écriture scientifique de ${fmt(value, 8)} ?`, choices, answer,
    hint: 'Écriture scientifique : $a \\times 10^n$ avec $1 \\le a < 10$ (un seul chiffre non nul avant la virgule).',
    explanation: `${fmt(value, 8)} $= ${tex(mant)} \\times 10^{${n}}$.`,
    steps: [
      `On place la virgule après le premier chiffre non nul : $a = ${tex(mant)}$ (on a bien $1 \\le a < 10$).`,
      `On compte de combien de rangs la virgule s’est déplacée : ${Math.abs(n)} rang${Math.abs(n) > 1 ? 's' : ''} vers la ${n > 0 ? 'gauche, donc exposant positif' : 'droite, donc exposant négatif'}.`,
      `Résultat : ${good}.`,
    ],
  };
}

function genVraiFaux(rng) {
  const items = [
    { s: '$(-2)^2 = -4$', v: false, e: '$(-2)^2 = (-2) \\times (-2) = 4$ : le carré d’un nombre est toujours positif.' },
    { s: '$-2^2 = -4$', v: true, e: 'Sans parenthèses, l’exposant ne porte que sur 2 : $-2^2 = -(2^2) = -4$.' },
    { s: '$5^0 = 1$', v: true, e: 'Par convention, $a^0 = 1$ pour tout nombre $a$ non nul.' },
    { s: '$2^3 = 6$', v: false, e: '$2^3 = 2 \\times 2 \\times 2 = 8$ (et non $2 \\times 3$).' },
    { s: '$10^{-2} = 0{,}01$', v: true, e: '$10^{-2} = \\frac{1}{100} = 0{,}01$.' },
    { s: '$3^2 \\times 3^4 = 3^8$', v: false, e: 'On additionne les exposants : $3^2 \\times 3^4 = 3^{6}$.' },
  ];
  const it = pick(rng, items);
  const others = items.filter((x) => x !== it);
  const justifs = [it.e, pick(rng, others).e];
  const j = rng() < 0.5 ? 0 : 1;
  const justifications = j === 0 ? justifs : [justifs[1], justifs[0]];
  return {
    type: 'vraifaux', notion: 'Pièges des puissances', statement: it.s, answer: it.v,
    question: 'Vrai ou faux ? Puis choisis la bonne justification.', justifications, justificationAnswer: justifications.indexOf(it.e),
    hint: 'Attention aux parenthèses et aux règles de calcul.', explanation: it.e, steps: [it.e],
  };
}

export default {
  id: 'm4-puissances',
  subject: 'maths',
  subjectName: 'Mathématiques',
  grade: '4e',
  track: 'tronc-commun',
  prerequisites: ['5e-relatifs', 'math-calcul'],
  domain: 'Nombres et calculs',
  title: 'Les puissances',
  emoji: '⚡',
  color: '#0984e3',
  summary: 'Programme de 4e : puissances d’exposant entier, règles de calcul, puissances de 10, écriture scientifique.',
  lesson: {
    intro: 'Une **puissance** est une façon courte d’écrire une multiplication répétée : $a^n = a \\times a \\times \\dots \\times a$ ($n$ facteurs).',
    rules: [
      { title: 'Définition', text: 'Pour $n \\ge 1$ : $a^n$ est le produit de $n$ facteurs égaux à $a$. On lit « $a$ exposant $n$ ». Par convention $a^0 = 1$ et $a^{-n} = \\frac{1}{a^n}$.', examples: ['$2^3 = 2 \\times 2 \\times 2 = 8$', '$(-3)^2 = 9$', '$5^{-1} = \\frac{1}{5}$'] },
      { title: 'Règles de calcul (même base)', text: '$a^m \\times a^n = a^{m+n}$ ; $\\frac{a^m}{a^n} = a^{m-n}$ ; $(a^m)^n = a^{m \\times n}$.', examples: ['$2^3 \\times 2^4 = 2^7$', '$\\frac{5^6}{5^2} = 5^4$'] },
      { title: 'Puissances de 10', text: '$10^n$ = 1 suivi de $n$ zéros ; $10^{-n}$ = 0,0…01 avec le 1 au $n$-ième rang après la virgule.', examples: ['$10^3 = 1\\,000$', '$10^{-2} = 0{,}01$'] },
      { title: 'Écriture scientifique', text: 'Tout nombre positif s’écrit $a \\times 10^n$ avec $1 \\le a < 10$.', examples: ['$34\\,000 = 3{,}4 \\times 10^4$', '$0{,}005 = 5 \\times 10^{-3}$'] },
    ],
    pitfalls: ['$2^3 \\ne 2 \\times 3$ : $2^3 = 8$.', '$-2^2 = -4$ mais $(-2)^2 = 4$ : les parenthèses changent tout.', 'On n’additionne les exposants que pour un **produit** de puissances de même base.'],
    tip: 'Pour l’écriture scientifique, une seule question : « où placer la virgule pour n’avoir qu’un chiffre (non nul) devant ? »',
  },
  generators: [genValeur, genRegles, genPuiss10, genScientifique, genVraiFaux],
};
