// 5e – Maths : les nombres relatifs (repérer, comparer, additionner, soustraire).
import { pick, randInt, shuffle, buildChoices } from '../../core/utils.js';

const r = (n) => (n < 0 ? `(−${Math.abs(n)})` : `(+${n})`);
const plain = (n) => (n < 0 ? `−${Math.abs(n)}` : String(n));
const ans = (n) => [plain(n), String(n), n > 0 ? `+${n}` : String(n)];

function genComparer(rng, level) {
  let a = randInt(rng, -15, 15), b = randInt(rng, -15, 15);
  if (level >= 2 && rng() < 0.6) { a = -randInt(rng, 1, 15); b = -randInt(rng, 1, 15); }
  const sign = a < b ? '<' : a > b ? '>' : '=';
  return {
    type: 'qcm', notion: 'Comparer des relatifs',
    question: `Quel signe faut-il mettre entre ${plain(a)} et ${plain(b)} ?`, choices: ['<', '>', '='], answer: ['<', '>', '='].indexOf(sign),
    hint: 'Sur une droite graduée, le plus petit est le plus à gauche. Entre deux négatifs, le plus petit est celui qui est le plus loin de zéro.',
    explanation: `${plain(a)} ${sign} ${plain(b)}.${a < 0 && b < 0 ? ' Pour deux nombres négatifs, le plus petit est celui qui a la plus grande distance à zéro.' : ''}`,
  };
}

function genRanger(rng) {
  const set = new Set();
  while (set.size < 4) set.add(randInt(rng, -20, 20));
  const sorted = [...set].sort((x, y) => x - y);
  return {
    type: 'ordre', notion: 'Ranger des relatifs', question: 'Range ces nombres dans l’ordre croissant.', items: sorted.map(plain), separator: ' < ',
    hint: 'Commence par le négatif le plus éloigné de zéro.', explanation: `${sorted.map(plain).join(' < ')}.`,
  };
}

function genAddition(rng, level) {
  const a = randInt(rng, -12, 12) || 3, b = randInt(rng, -12, 12) || -4;
  const s = a + b;
  return {
    type: 'trous', notion: 'Additionner des relatifs', question: 'Calcule.', text: `${r(a)} + ${r(b)} = ___`, answers: [ans(s)],
    hint: 'Même signe : on additionne les distances à zéro et on garde le signe. Signes contraires : on soustrait les distances et on prend le signe du nombre le plus éloigné de zéro.',
    explanation: Math.sign(a) === Math.sign(b) ? `Même signe : ${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(s)}, signe ${a < 0 ? '−' : '+'} → ${plain(s)}.` : `Signes contraires : ${Math.max(Math.abs(a), Math.abs(b))} − ${Math.min(Math.abs(a), Math.abs(b))} = ${Math.abs(s)}, signe du plus éloigné de zéro → ${plain(s)}.`,
  };
}

function genSoustraction(rng) {
  const a = randInt(rng, -10, 10), b = randInt(rng, -10, 10) || 5;
  const d = a - b;
  return {
    type: 'trous', notion: 'Soustraire des relatifs', question: 'Calcule (soustraire, c’est ajouter l’opposé).', text: `${r(a)} − ${r(b)} = ___`, answers: [ans(d)],
    hint: `Soustraire ${r(b)}, c’est ajouter son opposé ${r(-b)}.`,
    explanation: `${r(a)} − ${r(b)} = ${r(a)} + ${r(-b)} = ${plain(d)}.`,
  };
}

function genOppose(rng) {
  const a = randInt(rng, -30, 30) || 7;
  const { choices, answer } = buildChoices(rng, plain(-a), [plain(a), plain(-a + 1), plain(a * 2), '0'], 4);
  return {
    type: 'qcm', notion: 'Opposé d’un nombre', question: `Quel est l’opposé de ${plain(a)} ?`, choices, answer,
    hint: 'Deux nombres opposés ont la même distance à zéro mais des signes contraires.', explanation: `L’opposé de ${plain(a)} est ${plain(-a)} : leur somme fait 0.`,
  };
}

function genTemperature(rng) {
  const t1 = randInt(rng, -12, 5), delta = randInt(rng, 3, 15) * (rng() < 0.5 ? 1 : -1);
  const t2 = t1 + delta;
  return {
    type: 'trous', notion: 'Problèmes avec des relatifs', question: 'Résous le problème.',
    text: `Le matin, il fait ${plain(t1)} °C. La température ${delta > 0 ? 'monte' : 'baisse'} de ${Math.abs(delta)} °C. Il fait maintenant ___ °C.`, answers: [ans(t2)],
    hint: delta > 0 ? 'Monter, c’est ajouter.' : 'Baisser, c’est soustraire.', explanation: `${plain(t1)} ${delta > 0 ? '+' : '−'} ${Math.abs(delta)} = ${plain(t2)} °C.`,
  };
}

export default {
  id: '5e-relatifs',
  subject: '5e',
  subjectName: 'Mathématiques (5e)',
  domain: 'Maths 5e',
  title: 'Les nombres relatifs',
  emoji: '🌡️',
  color: '#0984e3',
  summary: 'Programme de 5e : nombres relatifs, droite graduée, comparer et ranger, opposé, addition et soustraction de relatifs, problèmes (températures).',
  lesson: {
    intro: 'En 5e, on découvre les nombres **négatifs** ! Avec les positifs, ce sont les **nombres relatifs**. On les rencontre avec les **températures**, les **altitudes**, les **étages** (sous-sol)…',
    rules: [
      { title: 'Repérer et comparer', text: 'Sur une droite graduée, les négatifs sont **à gauche de 0**. Le plus petit est le plus à gauche.', examples: ['−7 < −3 < 0 < 2'] },
      { title: 'L’opposé', text: 'Deux nombres **opposés** ont la même distance à zéro et des signes contraires. Leur somme vaut 0.', examples: ['L’opposé de −5 est 5.'] },
      { title: 'Additionner', text: '**Même signe** : on additionne les distances à zéro, on garde le signe. **Signes contraires** : on soustrait les distances, on prend le signe du plus éloigné de zéro.', examples: ['(−3) + (−4) = −7', '(−8) + (+5) = −3'] },
      { title: 'Soustraire', text: 'Soustraire un nombre, c’est **ajouter son opposé**.', examples: ['(+2) − (−5) = (+2) + (+5) = 7'] },
    ],
    pitfalls: ['−8 est plus petit que −3 (il fait plus froid à −8 °C !).', 'Moins par moins dans une soustraction : (−2) − (−6) = (−2) + 6 = 4.'],
    tip: 'Pense au thermomètre : monter = ajouter, descendre = enlever.',
  },
  generators: [genComparer, genRanger, genAddition, genAddition, genSoustraction, genOppose, genTemperature],
};
