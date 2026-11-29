// ⚽ English football : vocabulaire du foot en anglais, avec écoute, et petites phrases de match.
import { pick, shuffle, buildChoices } from '../../core/utils.js';
import { numberToWords } from '../anglais/nombres-dates.js';

const VOCAB = [
  ['le but', 'goal'], ['le terrain', 'pitch'], ['l’arbitre', 'referee'], ['le gardien', 'goalkeeper'], ['le joueur', 'player'],
  ['l’équipe', 'team'], ['le ballon', 'ball'], ['le match', 'match'], ['l’entraîneur', 'coach'], ['les supporters', 'fans'],
  ['le maillot', 'shirt'], ['les crampons', 'boots'], ['gagner', 'win'], ['perdre', 'lose'], ['tirer', 'shoot'], ['marquer', 'score'],
  ['un match nul', 'draw'], ['le stade', 'stadium'], ['le carton rouge', 'red card'], ['la mi-temps', 'half-time'],
];

const PHRASES = [
  ['Il marque un but.', 'He scores a goal.', ['He score a goal.', 'He scoring a goal.', 'He is score a goal.']],
  ['Quel est le score ?', 'What’s the score?', ['How is the score?', 'Where is the score?', 'Who is the score?']],
  ['Nous avons gagné le match !', 'We won the match!', ['We winned the match!', 'We have win the match!', 'Us won the match!']],
  ['Mon joueur préféré est le gardien.', 'My favourite player is the goalkeeper.', ['My player favourite is the goalkeeper.', 'My favourite player are the goalkeeper.', 'Me favourite player is the goalkeeper.']],
  ['Elle joue au football le samedi.', 'She plays football on Saturdays.', ['She play football on Saturdays.', 'She playing football on Saturdays.', 'She plays football in Saturday.']],
  ['L’arbitre siffle.', 'The referee blows the whistle.', ['The referee blow the whistle.', 'The referee is whistle.', 'The arbitre blows the whistle.']],
];

function genFrEn(rng) {
  const [fr, en] = pick(rng, VOCAB);
  const { choices, answer } = buildChoices(rng, en, VOCAB.map((v) => v[1]), 4);
  return { type: 'qcm', notion: 'Football vocabulary', question: `Comment dit-on « ${fr} » en anglais ?`, choices, answer,
    hint: 'Pense aux commentaires des matchs anglais !', explanation: `« ${fr} » = « ${en} ».` };
}
function genEcoute(rng) {
  const [fr, en] = pick(rng, VOCAB);
  const { choices, answer } = buildChoices(rng, fr, VOCAB.map((v) => v[0]), 4);
  return { type: 'qcm', notion: 'Compréhension orale', question: '🎧 Écoute : que veut dire ce mot ?', choices, answer,
    audio: { text: en, lang: 'en-GB' }, hint: 'Réécoute plus lentement.', explanation: `« ${en} » = ${fr}.` };
}
function genEcrire(rng) {
  const [fr, en] = pick(rng, VOCAB);
  return { type: 'trous', notion: 'Football vocabulary', question: 'Écris le mot en anglais.', text: `${fr} → ___`, answers: [[en, en.replace('-', ' ')]],
    hint: `Il commence par « ${en[0]} ».`, explanation: `« ${fr} » = « ${en} ».` };
}
function genPhrase(rng) {
  const [fr, good, bad] = pick(rng, PHRASES);
  const choices = shuffle(rng, [good, ...bad]);
  return { type: 'qcm', notion: 'Phrases de match', question: `Comment dit-on « ${fr} » ?`, choices, answer: choices.indexOf(good),
    hint: 'Attention au -s de la 3e personne et aux verbes irréguliers (win → won).', explanation: `On dit « ${good} ».` };
}
function genScore(rng) {
  const a = Math.floor(rng() * 5), b = Math.floor(rng() * 5);
  const said = `${numberToWords(a)}-${numberToWords(b)}`.replace(/zero/g, 'nil');
  const choices = shuffle(rng, [...new Set([`${a} – ${b}`, `${b + 1} – ${a}`, `${a + 1} – ${b + 2}`, `${a} – ${b + 3}`])]).slice(0, 4);
  return { type: 'qcm', notion: 'Le score en anglais', question: '🎧 Écoute le commentateur : quel est le score ?', choices, answer: choices.indexOf(`${a} – ${b}`),
    audio: { text: `The score is ${said}.`, lang: 'en-GB' },
    hint: 'En anglais britannique, 0 se dit « nil » dans un score de foot !', explanation: `« ${said} » = ${a} – ${b}.` };
}

export default {
  id: 'foot-anglais',
  subject: 'foot',
  subjectName: 'Anglais',
  domain: 'English football',
  title: 'Football in English',
  emoji: '🏴',
  color: '#388e3c',
  summary: 'Vocabulaire du football en anglais (goal, pitch, referee, goalkeeper…), écoute, scores en anglais (nil), phrases de match au présent simple et au prétérit (won).',
  lesson: {
    intro: 'Le football moderne est né en **Angleterre**. Beaucoup de mots du foot viennent de l’anglais : « penalty », « corner »… et même « football » (foot = pied, ball = ballon) !',
    rules: [
      { title: 'On the pitch', text: '**goal** (but), **pitch** (terrain), **referee** (arbitre), **goalkeeper** (gardien), **player** (joueur), **team** (équipe), **coach** (entraîneur), **fans** (supporters).', examples: ['The goalkeeper catches the ball.'] },
      { title: 'Actions', text: '**shoot** (tirer), **score** (marquer), **win** (gagner), **lose** (perdre), **draw** (match nul).', examples: ['He scores a goal! (-s à la 3e personne)'] },
      { title: 'Le score', text: 'On lit « two-one » pour 2-1 et « nil » pour zéro.', examples: ['The score is three-nil. (3-0)'] },
    ],
    pitfalls: [
      'Aux États-Unis, le football s’appelle « soccer » (« football » y désigne un autre sport).',
      'Win → won au passé : « We won the match! » (pas « winned »).',
    ],
    tip: 'Regarde les résumés de matchs en anglais : tu vas reconnaître plein de mots !',
  },
  generators: [genFrEn, genEcoute, genEcrire, genPhrase, genScore],
};
