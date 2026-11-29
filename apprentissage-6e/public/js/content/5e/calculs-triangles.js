// 5e – Maths : priorités opératoires et somme des angles d'un triangle.
import { pick, randInt, buildChoices } from '../../core/utils.js';

function genPriorites(rng, level) {
  const a = randInt(rng, 2, 15), b = randInt(rng, 2, 9), c = randInt(rng, 2, 9), d = randInt(rng, 1, 20);
  const forms = [
    { t: `${a} + ${b} × ${c}`, v: a + b * c, why: `On calcule d’abord ${b} × ${c} = ${b * c}, puis ${a} + ${b * c}.` },
    { t: `${b} × ${c} − ${Math.min(d, b * c)}`, v: b * c - Math.min(d, b * c), why: `On calcule d’abord ${b} × ${c} = ${b * c}.` },
    { t: `(${a} + ${b}) × ${c}`, v: (a + b) * c, why: `Les parenthèses d’abord : ${a} + ${b} = ${a + b}, puis × ${c}.` },
    { t: `${a * c} ÷ ${c} + ${b}`, v: a + b, why: `La division d’abord : ${a * c} ÷ ${c} = ${a}, puis + ${b}.` },
    { t: `${d + b * c} − ${b} × ${c}`, v: d, why: `La multiplication d’abord : ${b} × ${c} = ${b * c}, puis ${d + b * c} − ${b * c}.` },
  ];
  const f = pick(rng, level === 1 ? forms.slice(0, 3) : forms);
  return {
    type: 'trous', notion: 'Priorités opératoires', question: 'Calcule en respectant les priorités.', text: `${f.t} = ___`, answers: [[String(f.v)]],
    hint: '1) Les parenthèses. 2) Les multiplications et divisions. 3) Les additions et soustractions (de gauche à droite).',
    explanation: `${f.why} Résultat : ${f.v}.`,
  };
}

function genAngles(rng) {
  const a = randInt(rng, 20, 100), b = randInt(rng, 20, 150 - a);
  const c = 180 - a - b;
  return {
    type: 'trous', notion: 'Somme des angles d’un triangle', question: 'Dans un triangle, deux angles mesurent :',
    text: `${a}° et ${b}°. Le troisième angle mesure ___ °.`, answers: [[String(c)]],
    hint: 'La somme des trois angles d’un triangle est toujours égale à 180°.',
    explanation: `180 − ${a} − ${b} = ${c}°.`,
  };
}

function genTriangleType(rng) {
  const cases = [
    { angles: [60, 60, 60], ans: 'équilatéral', why: 'Trois angles de 60° : le triangle est équilatéral.' },
    { angles: [90, 45, 45], ans: 'rectangle et isocèle', why: 'Un angle droit et deux angles égaux.' },
    { angles: [90, 30, 60], ans: 'rectangle', why: 'Il a un angle de 90°.' },
    { angles: [40, 40, 100], ans: 'isocèle', why: 'Deux angles égaux : le triangle est isocèle.' },
    { angles: [70, 70, 40], ans: 'isocèle', why: 'Deux angles égaux : le triangle est isocèle.' },
  ];
  const k = pick(rng, cases);
  const { choices, answer } = buildChoices(rng, k.ans, ['équilatéral', 'rectangle', 'isocèle', 'rectangle et isocèle', 'quelconque'], 4);
  return {
    type: 'qcm', notion: 'Triangles particuliers', question: `Un triangle a des angles de ${k.angles.join('°, ')}°. Il est…`, choices, answer,
    hint: 'Un angle droit → rectangle ; deux angles égaux → isocèle ; trois angles de 60° → équilatéral.', explanation: k.why,
  };
}

function genPossible(rng) {
  const a = randInt(rng, 30, 100), b = randInt(rng, 30, 100), c = rng() < 0.5 ? 180 - a - b : randInt(rng, 20, 90);
  const possible = a + b + c === 180 && c > 0;
  const good = 'La somme des angles d’un triangle vaut toujours 180°.';
  return {
    type: 'vraifaux', notion: 'Somme des angles d’un triangle', statement: `Un triangle peut avoir des angles de ${a}°, ${b}° et ${c}°.`, answer: possible,
    question: 'Vrai ou faux ? Choisis la règle utile.', justifications: [good, 'La somme des angles d’un triangle vaut 360°.', 'Les trois angles d’un triangle sont toujours égaux.'], justificationAnswer: 0,
    hint: `Additionne : ${a} + ${b} + ${c}.`, explanation: `${a} + ${b} + ${c} = ${a + b + c}° ${possible ? '= 180° : c’est possible.' : '≠ 180° : c’est impossible.'}`,
  };
}

export default {
  id: '5e-calculs-triangles',
  subject: '5e',
  subjectName: 'Mathématiques (5e)',
  domain: 'Maths 5e',
  title: 'Priorités et angles du triangle',
  emoji: '🔺',
  color: '#6c5ce7',
  summary: 'Programme de 5e : priorités opératoires (parenthèses, multiplication et division avant addition et soustraction), somme des angles d’un triangle (180°), triangles particuliers.',
  lesson: {
    intro: 'En 5e, on apprend à enchaîner les calculs dans le bon ordre et on découvre une règle magique des triangles : leurs angles font toujours **180°** au total !',
    rules: [
      { title: 'Les priorités', text: '1) **Parenthèses**. 2) **× et ÷**. 3) **+ et −**, de gauche à droite.', examples: ['5 + 3 × 4 = 5 + 12 = 17', '(5 + 3) × 4 = 32'] },
      { title: 'Somme des angles', text: 'Dans tout triangle, **â + b̂ + ĉ = 180°**.', examples: ['Si deux angles font 50° et 70°, le troisième fait 60°.'] },
      { title: 'Triangles particuliers', text: '**Équilatéral** : trois angles de 60°. **Isocèle** : deux angles égaux. **Rectangle** : un angle de 90°.', examples: [] },
    ],
    pitfalls: ['5 + 3 × 4 ne fait pas 32 : la multiplication est prioritaire.', 'Un triangle ne peut pas avoir deux angles droits (90 + 90 = 180, il ne resterait rien).'],
    tip: 'Pour vérifier les 180°, découpe les trois coins d’un triangle en papier et colle-les côte à côte : ils forment un angle plat !',
  },
  generators: [genPriorites, genPriorites, genAngles, genTriangleType, genPossible],
};
