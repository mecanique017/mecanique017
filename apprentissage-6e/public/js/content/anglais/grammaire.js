// Anglais – Grammaire A1 : be, have got, présent simple (-s), négation, there is/are, mots interrogatifs, pluriels, phrases utiles.
import { pick, shuffle } from '../../core/utils.js';

const BE = [
  ['I ___ eleven.', 'am'], ['She ___ my sister.', 'is'], ['My parents ___ at home.', 'are'], ['The dog ___ hungry.', 'is'],
  ['We ___ in the classroom.', 'are'], ['You ___ my best friend.', 'are'], ['It ___ sunny today.', 'is'], ['Tom and Lily ___ twins.', 'are'],
  ['My teacher ___ very nice.', 'is'], ['They ___ from London.', 'are'],
];
const HAVE = [
  ['She ___ got a cat.', 'has'], ['We ___ got two dogs.', 'have'], ['I ___ got a new bike.', 'have'], ['My brother ___ got blue eyes.', 'has'],
  ['They ___ got a big house.', 'have'], ['Tom ___ got a red schoolbag.', 'has'],
];
// [verbe, 3e personne]
const VERBS = [['play', 'plays'], ['like', 'likes'], ['eat', 'eats'], ['watch', 'watches'], ['go', 'goes'], ['do', 'does'], ['study', 'studies'], ['read', 'reads'], ['swim', 'swims'], ['have', 'has']];
const COMPL = { play: 'football on Saturdays', like: 'chocolate', eat: 'an apple every day', watch: 'TV in the evening', go: 'to school by bus', do: 'the dishes', study: 'English', read: 'a book every week', swim: 'very fast', have: 'breakfast at 7' };
const S3 = ['He', 'She', 'My brother', 'Emma', 'My sister'];
const SPL = ['I', 'You', 'We', 'They', 'My friends'];

const WH = [
  ['___ old are you?', 'How', 'pour l’âge'], ['___ is your name?', 'What', 'pour une chose ou un nom'], ['___ do you live?', 'Where', 'pour un lieu'],
  ['___ is your birthday?', 'When', 'pour un moment'], ['___ is your favourite teacher?', 'Who', 'pour une personne'], ['___ are you sad?', 'Why', 'pour une raison'],
];
const PLURALS = [['child', 'children'], ['man', 'men'], ['woman', 'women'], ['mouse', 'mice'], ['foot', 'feet'], ['tooth', 'teeth'], ['box', 'boxes'], ['bus', 'buses'], ['baby', 'babies'], ['sheep', 'sheep'], ['book', 'books'], ['dog', 'dogs']];
const PHRASES = [
  ['J’ai onze ans.', 'I am eleven.', ['I have eleven years.', 'I has eleven.', 'I am eleven year.']],
  ['Comment vas-tu ?', 'How are you?', ['How old are you?', 'Who are you?', 'Where are you?']],
  ['Je m’appelle Léa.', 'My name is Léa.', ['I call Léa.', 'My name are Léa.', 'Me name is Léa.']],
  ['J’aime le chocolat.', 'I like chocolate.', ['I likes chocolate.', 'I am like chocolate.', 'I liking chocolate.']],
  ['Il fait beau (ensoleillé).', 'It’s sunny.', ['It’s rainy.', 'He is beautiful.', 'It’s cold.']],
  ['Quelle heure est-il ?', 'What time is it?', ['How old is it?', 'What is the hour?', 'Where is it?']],
  ['Je n’ai pas de frère.', 'I haven’t got a brother.', ['I have got a brother.', 'I hasn’t got a brother.', 'I haven’t got no brother.']],
  ['Elle ne joue pas au tennis.', 'She doesn’t play tennis.', ['She don’t play tennis.', 'She doesn’t plays tennis.', 'She not play tennis.']],
];

function genBe(rng) {
  const [text, ans] = pick(rng, BE);
  return {
    type: 'trous', notion: 'Le verbe « be »', question: 'Complète avec la bonne forme de « be ».', text,
    answers: [[ans]], choices: ['am', 'is', 'are'],
    hint: 'I → am ; he / she / it (une seule personne ou chose) → is ; we / you / they (plusieurs) → are.',
    explanation: `${text.replace('___', ans.toUpperCase())} — ${ans === 'am' ? 'avec « I », on utilise « am »' : ans === 'is' ? 'sujet au singulier (he, she, it) → « is »' : 'sujet au pluriel ou « you » → « are »'}.`,
  };
}

function genHave(rng) {
  const [text, ans] = pick(rng, HAVE);
  return {
    type: 'trous', notion: 'Have got', question: 'Complète avec « have » ou « has ».', text, answers: [[ans]], choices: ['have', 'has'],
    hint: 'He / she / it → has got ; I / you / we / they → have got.',
    explanation: `${text.replace('___', ans.toUpperCase())} — ${ans === 'has' ? '3e personne du singulier → « has got »' : '« have got » avec I, you, we, they'}.`,
  };
}

function genPresent(rng, level) {
  const [v, v3] = pick(rng, level === 1 ? VERBS.filter((x) => x[0] + 's' === x[1]) : VERBS);
  const third = rng() < 0.6;
  const subj = pick(rng, third ? S3 : SPL);
  const form = third ? v3 : v;
  return {
    type: 'trous', notion: 'Présent simple', question: `Conjugue « ${v} » au présent simple.`,
    text: `${subj} ___ (${v}) ${COMPL[v]}.`, answers: [[form]],
    hint: 'Avec he, she, it (3e personne du singulier), on ajoute -s (ou -es, ou -ies). Sinon, le verbe ne change pas.',
    explanation: third ? `« ${subj} » = 3e personne du singulier → ${v} + s = « ${v3} »${v3.endsWith('es') && v !== 'have' ? ' (verbe en -o, -sh, -ch, -y…)' : v === 'have' ? ' (irrégulier)' : ''}.` : `Avec « ${subj} », le verbe ne prend pas de -s : « ${v} ».`,
  };
}

function genNegation(rng) {
  const third = rng() < 0.5;
  const subj = pick(rng, third ? S3.slice(0, 4) : SPL.slice(0, 4));
  const [v] = pick(rng, VERBS.filter((x) => x[0] !== 'do' && x[0] !== 'have'));
  const ans = third ? 'doesn’t' : 'don’t';
  return {
    type: 'trous', notion: 'La négation', question: 'Complète avec « don’t » ou « doesn’t ».',
    text: `${subj} ___ ${v} ${COMPL[v]}.`, answers: [[ans, third ? "doesn't" : "don't", third ? 'does not' : 'do not']],
    choices: ['don’t', 'doesn’t'],
    hint: 'He / she / it → doesn’t ; les autres → don’t. Après, le verbe reste à la forme de base (sans -s).',
    explanation: `${subj} ${ans} ${v} ${COMPL[v]}. ${third ? 'Le -s passe sur « does » : « doesn’t » + verbe sans -s.' : '« don’t » + verbe à la base.'}`,
  };
}

function genThere(rng) {
  const items = [['There ___ a cat in the garden.', 'is'], ['There ___ three apples on the table.', 'are'], ['There ___ twenty pupils in my class.', 'are'], ['There ___ a book on my desk.', 'is'], ['There ___ two dogs in the street.', 'are']];
  const [text, ans] = pick(rng, items);
  return {
    type: 'trous', notion: 'There is / there are', question: 'Complète avec « is » ou « are ».', text, answers: [[ans]], choices: ['is', 'are'],
    hint: 'There is + un seul ; there are + plusieurs.', explanation: `${text.replace('___', ans.toUpperCase())} : ${ans === 'is' ? 'un seul élément' : 'plusieurs éléments'}.`,
  };
}

function genWh(rng) {
  const [text, ans, why] = pick(rng, WH);
  const choices = shuffle(rng, ['What', 'Where', 'When', 'Who', 'How', 'Why']).filter((x) => x !== ans).slice(0, 3).concat(ans);
  const sh = shuffle(rng, choices);
  return {
    type: 'qcm', notion: 'Mots interrogatifs', question: `Complète la question : « ${text} »`, choices: sh, answer: sh.indexOf(ans),
    hint: 'What = quoi / quel ; Where = où ; When = quand ; Who = qui ; How = comment ; Why = pourquoi.',
    explanation: `« ${text.replace('___', ans)} » : on utilise « ${ans} » ${why}.`,
  };
}

function genPluriel(rng, level) {
  const [s, p] = pick(rng, level === 1 ? PLURALS.slice(6) : PLURALS);
  return {
    type: 'trous', notion: 'Le pluriel', question: 'Écris le pluriel en anglais.', text: `one ${s} → two ___`, answers: [[p]],
    hint: 'En général on ajoute -s, mais certains pluriels sont irréguliers (child, man, mouse, foot…).',
    explanation: `${s} → ${p}${p === s + 's' ? ' (pluriel régulier en -s)' : p === s + 'es' ? ' (après -x, -s, -sh, -ch : on ajoute -es)' : s.endsWith('y') ? ' (consonne + y → -ies)' : ' (pluriel irrégulier, à apprendre par cœur)'}.`,
  };
}

function genPhrase(rng) {
  const [fr, good, bad] = pick(rng, PHRASES);
  const choices = shuffle(rng, [good, ...bad]);
  return {
    type: 'qcm', notion: 'Phrases utiles', question: `Comment dit-on « ${fr} » en anglais ?`, choices, answer: choices.indexOf(good),
    hint: 'Attention aux pièges du mot à mot : l’anglais ne se construit pas toujours comme le français.',
    explanation: `On dit « ${good} ».${fr.startsWith('J’ai onze') ? ' En anglais, on « est » son âge : I am eleven.' : ''}`,
  };
}

export default {
  id: 'ang-grammaire',
  subject: 'anglais',
  subjectName: 'Anglais',
  domain: 'Grammaire',
  title: 'Grammar time',
  emoji: '🇬🇧',
  color: '#2c3e50',
  summary: 'Grammaire anglaise A1 : be (am/is/are), have got, présent simple et -s de la 3e personne, négation don’t/doesn’t, there is/are, mots interrogatifs, pluriels réguliers et irréguliers, phrases utiles.',
  lesson: {
    intro: 'Quelques règles simples suffisent pour faire de vraies phrases en anglais. La plus importante : le **-s de la 3e personne** !',
    rules: [
      { title: 'Be (être)', text: 'I **am** · you **are** · he / she / it **is** · we / you / they **are**.', examples: ['I am eleven. (J’ai onze ans : en anglais, on « est » son âge !)'] },
      { title: 'Have got (avoir)', text: 'I / you / we / they **have got** · he / she / it **has got**.', examples: ['She has got a cat.'] },
      { title: 'Le présent simple', text: 'Pour les habitudes. Avec **he / she / it**, on ajoute **-s** : she play**s**. Négation : **don’t** / **doesn’t** + verbe sans -s.', examples: ['He watches TV. She doesn’t like carrots.'] },
      { title: 'Questions et there is / are', text: '**What** (quoi), **Where** (où), **When** (quand), **Who** (qui), **How** (comment), **Why** (pourquoi). **There is** + singulier, **there are** + pluriel.', examples: ['Where do you live? There are three apples.'] },
    ],
    pitfalls: [
      '« I have eleven years » est faux : on dit « I am eleven ».',
      'Après « doesn’t », le verbe perd son -s : she doesn’t play (pas « plays »).',
      'Pluriels irréguliers : child → children, man → men, mouse → mice, foot → feet.',
    ],
    tip: 'He, she, it : le -s est là ! Répète cette petite phrase pour ne jamais l’oublier.',
  },
  generators: [genBe, genHave, genPresent, genPresent, genNegation, genThere, genWh, genPluriel, genPhrase],
};
