// 5e – Anglais : le prétérit (verbes réguliers en -ed, irréguliers, négation didn't).
import { pick, shuffle, buildChoices } from '../../core/utils.js';

const REG = [['play', 'played', 'football'], ['watch', 'watched', 'a film'], ['visit', 'visited', 'London'], ['walk', 'walked', 'to school'], ['listen', 'listened', 'to music'], ['cook', 'cooked', 'dinner'], ['study', 'studied', 'English'], ['stop', 'stopped', 'the car']];
const IRR = [['go', 'went', 'to the beach'], ['eat', 'ate', 'a pizza'], ['see', 'saw', 'a lion'], ['have', 'had', 'a party'], ['do', 'did', 'my homework'], ['make', 'made', 'a cake'], ['take', 'took', 'the bus'], ['buy', 'bought', 'a ball'], ['win', 'won', 'the match'], ['swim', 'swam', 'in the sea']];
const SUBJ = ['I', 'You', 'He', 'She', 'We', 'They', 'My brother', 'Tom and Lucy'];
const TIME = ['yesterday', 'last Saturday', 'last summer', 'two days ago'];

function genForme(rng, level) {
  const irr = rng() < (level === 1 ? 0.3 : 0.6);
  const [v, past, c] = pick(rng, irr ? IRR : REG);
  const s = pick(rng, SUBJ);
  return {
    type: 'trous', notion: irr ? 'Prétérit irrégulier' : 'Prétérit régulier', question: `Mets le verbe « ${v} » au prétérit.`,
    text: `${s} ___ (${v}) ${c} ${pick(rng, TIME)}.`, answers: [[past]],
    hint: irr ? 'C’est un verbe irrégulier : sa forme s’apprend par cœur.' : 'Verbe régulier : on ajoute -ed (study → studied, stop → stopped).',
    explanation: `${v} → ${past}. Au prétérit, la forme est la même à toutes les personnes.`,
  };
}

function genNegation(rng) {
  const [v, , c] = pick(rng, [...REG, ...IRR]);
  const s = pick(rng, SUBJ);
  return {
    type: 'trous', notion: 'Négation au prétérit', question: 'Complète la phrase négative.', text: `${s} ___ ${v} ${c} ${pick(rng, TIME)}.`,
    answers: [['didn’t', "didn't", 'did not']], choices: ['didn’t', 'don’t', 'doesn’t'],
    hint: 'Au prétérit, la négation est « didn’t » pour toutes les personnes, suivie du verbe à la base.',
    explanation: `${s} didn’t ${v} ${c}. Après didn’t, le verbe reste à la base (pas de -ed).`,
  };
}

function genIrregQcm(rng) {
  const [v, past] = pick(rng, IRR);
  const { choices, answer } = buildChoices(rng, past, [v + 'ed', IRR.find((x) => x[0] !== v)[1], v + 's', pick(rng, IRR.filter((x) => x[0] !== v))[1]], 4);
  return {
    type: 'qcm', notion: 'Prétérit irrégulier', question: `Quel est le prétérit de « ${v} » ?`, choices, answer,
    audio: { text: `${v}, ${past}`, lang: 'en-GB' },
    hint: 'Récite ta liste de verbes irréguliers : go, went ; eat, ate ; see, saw…', explanation: `${v} → ${past}.`,
  };
}

function genTraduction(rng) {
  const items = [
    ['Hier, j’ai joué au foot.', 'Yesterday, I played football.', ['Yesterday, I play football.', 'Yesterday, I playing football.', 'Yesterday, I have play football.']],
    ['Nous sommes allés à la plage.', 'We went to the beach.', ['We goed to the beach.', 'We go to the beach.', 'We are went to the beach.']],
    ['Elle n’a pas mangé de pizza.', 'She didn’t eat a pizza.', ['She didn’t ate a pizza.', 'She doesn’t eat a pizza.', 'She not ate a pizza.']],
    ['Ils ont gagné le match.', 'They won the match.', ['They winned the match.', 'They win the match.', 'They wins the match.']],
  ];
  const [fr, good, bad] = pick(rng, items);
  const choices = shuffle(rng, [good, ...bad]);
  return { type: 'qcm', notion: 'Traduire au prétérit', question: `Comment dit-on « ${fr} » ?`, choices, answer: choices.indexOf(good), hint: 'Prétérit = action terminée dans le passé. Attention aux irréguliers et à didn’t + base verbale.', explanation: `On dit « ${good} ».` };
}

export default {
  id: '5e-preterit',
  subject: '5e',
  subjectName: 'Anglais (5e)',
  domain: 'Anglais 5e',
  title: 'The past simple (prétérit)',
  emoji: '⏪',
  color: '#c0392b',
  summary: 'Programme d’anglais de 5e : prétérit des verbes réguliers (-ed) et irréguliers (went, ate, saw…), négation didn’t, marqueurs de temps (yesterday, last…, ago).',
  lesson: {
    intro: 'Pour raconter ce qui s’est passé (hier, le week-end dernier…), l’anglais utilise le **prétérit** (past simple).',
    rules: [
      { title: 'Verbes réguliers', text: 'On ajoute **-ed** : play → played, watch → watched. (study → studied, stop → stopped)', examples: ['I played football yesterday.'] },
      { title: 'Verbes irréguliers', text: 'À apprendre par cœur : go → **went**, eat → **ate**, see → **saw**, have → **had**, do → **did**, win → **won**…', examples: ['We went to London last summer.'] },
      { title: 'La négation', text: '**didn’t + verbe à la base**, pour toutes les personnes.', examples: ['She didn’t eat the cake.'] },
      { title: 'Les mots du passé', text: '**yesterday**, **last** Saturday / summer, two days **ago**.', examples: [] },
    ],
    pitfalls: ['Pas de -s à la 3e personne au prétérit : he played.', 'Après didn’t, pas de -ed : he didn’t play (pas « played »).'],
    tip: 'Fais une liste de 10 verbes irréguliers et récite-la comme une chanson : go-went, eat-ate, see-saw…',
  },
  generators: [genForme, genForme, genNegation, genIrregQcm, genTraduction],
};
