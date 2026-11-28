// Anglais – Vocabulaire de base (A1) : traduction, écoute, catégories.
import { pick, shuffle, sample, buildChoices } from '../../core/utils.js';

// [français, anglais (+ variantes acceptées séparées par |)]
export const LEXIQUE = {
  'les couleurs': [['rouge', 'red'], ['bleu', 'blue'], ['vert', 'green'], ['jaune', 'yellow'], ['noir', 'black'], ['blanc', 'white'], ['rose', 'pink'], ['violet', 'purple'], ['marron', 'brown'], ['gris', 'grey|gray']],
  'les animaux': [['chien', 'dog'], ['chat', 'cat'], ['cheval', 'horse'], ['oiseau', 'bird'], ['poisson', 'fish'], ['vache', 'cow'], ['cochon', 'pig'], ['lapin', 'rabbit'], ['souris', 'mouse'], ['ours', 'bear'], ['mouton', 'sheep'], ['poule', 'hen|chicken']],
  'la famille': [['mère', 'mother|mum'], ['père', 'father|dad'], ['sœur', 'sister'], ['frère', 'brother'], ['grand-mère', 'grandmother|grandma'], ['grand-père', 'grandfather|grandpa'], ['tante', 'aunt'], ['oncle', 'uncle'], ['fils', 'son'], ['fille (enfant)', 'daughter']],
  'l’école': [['stylo', 'pen'], ['crayon', 'pencil'], ['règle', 'ruler'], ['gomme', 'rubber|eraser'], ['cartable', 'schoolbag|school bag'], ['livre', 'book'], ['trousse', 'pencil case'], ['professeur', 'teacher'], ['élève', 'pupil|student'], ['tableau', 'board'], ['cahier', 'exercise book|notebook']],
  'la nourriture': [['pomme', 'apple'], ['pain', 'bread'], ['lait', 'milk'], ['eau', 'water'], ['fromage', 'cheese'], ['œuf', 'egg'], ['poulet', 'chicken'], ['gâteau', 'cake'], ['banane', 'banana'], ['fraise', 'strawberry'], ['beurre', 'butter']],
  'le corps': [['tête', 'head'], ['main', 'hand'], ['pied', 'foot'], ['œil', 'eye'], ['bouche', 'mouth'], ['nez', 'nose'], ['bras', 'arm'], ['jambe', 'leg'], ['oreille', 'ear'], ['dos', 'back']],
};
const CATS = Object.keys(LEXIQUE);
const en = (w) => w[1].split('|')[0];
const enAll = (w) => w[1].split('|');

function pickWord(rng, level) {
  const cat = pick(rng, level === 1 ? CATS.slice(0, 3) : CATS);
  return { cat, w: pick(rng, LEXIQUE[cat]) };
}

function genFrEn(rng, level) {
  const { cat, w } = pickWord(rng, level);
  const { choices, answer } = buildChoices(rng, en(w), LEXIQUE[cat].map(en), 4);
  return {
    type: 'qcm', notion: `Vocabulaire : ${cat}`,
    question: `Comment dit-on « ${w[0]} » en anglais ?`, choices, answer,
    hint: `C’est un mot du thème « ${cat} ».`,
    explanation: `« ${w[0]} » se dit « ${enAll(w).join(' » ou « ')} » en anglais.`,
  };
}

function genEnFr(rng, level) {
  const { cat, w } = pickWord(rng, level);
  const { choices, answer } = buildChoices(rng, w[0], LEXIQUE[cat].map((x) => x[0]), 4);
  return {
    type: 'qcm', notion: `Vocabulaire : ${cat}`,
    question: `Que veut dire « ${en(w)} » ?`, choices, answer,
    audio: { text: en(w), lang: 'en-GB' },
    hint: 'Écoute le mot et pense au thème des autres propositions.',
    explanation: `« ${en(w)} » signifie « ${w[0]} ».`,
  };
}

function genEcrire(rng, level) {
  const { cat, w } = pickWord(rng, level);
  return {
    type: 'trous', notion: `Vocabulaire : ${cat}`,
    question: 'Écris le mot en anglais.', text: `${w[0]} → ___`, answers: [enAll(w)],
    hint: `Ça commence par « ${en(w)[0]} » et il y a ${en(w).length} lettres.`,
    explanation: `« ${w[0]} » = « ${enAll(w).join(' » ou « ')} ».`,
  };
}

function genEcoute(rng, level) {
  const { cat, w } = pickWord(rng, level);
  const { choices, answer } = buildChoices(rng, en(w), LEXIQUE[cat].map(en), 4);
  return {
    type: 'qcm', notion: 'Compréhension orale',
    question: '🎧 Écoute bien : quel mot entends-tu ?', choices, answer,
    audio: { text: en(w), lang: 'en-GB' },
    hint: 'Réécoute plus lentement et regarde la première lettre de chaque mot.',
    explanation: `Le mot était « ${en(w)} » (= ${w[0]}).`,
  };
}

function genDicteeMot(rng, level) {
  const { w } = pickWord(rng, level);
  return {
    type: 'dictee', notion: 'Compréhension orale', lang: 'en-GB',
    question: 'Écoute et écris le mot anglais que tu entends.', text: en(w),
    hint: `Indice : en français, c’est « ${w[0]} ».`,
    explanation: `Le mot était « ${en(w)} » (= ${w[0]}).`,
  };
}

function genCategorie(rng, level) {
  const cat = pick(rng, CATS);
  const good = sample(rng, LEXIQUE[cat], level === 1 ? 2 : 3).map(en);
  const bad = sample(rng, CATS.filter((c) => c !== cat).flatMap((c) => LEXIQUE[c].map(en)).filter((x) => !LEXIQUE[cat].map(en).includes(x)), 4);
  const tokens = shuffle(rng, [...good, ...bad]);
  return {
    type: 'identification', notion: `Vocabulaire : ${cat}`,
    question: `Clique sur tous les mots anglais du thème « ${cat} ».`, tokens,
    targets: tokens.map((t, i) => (good.includes(t) ? i : -1)).filter((i) => i >= 0),
    hint: 'Traduis chaque mot dans ta tête.',
    explanation: `Thème « ${cat} » : ${good.join(', ')}.`,
  };
}

export default {
  id: 'ang-vocabulaire',
  subject: 'anglais',
  subjectName: 'Anglais',
  domain: 'Vocabulaire',
  title: 'My first words',
  emoji: '🗣️',
  color: '#e74c3c',
  summary: 'Vocabulaire anglais A1 : couleurs, animaux, famille, école, nourriture, corps ; traduction dans les deux sens, écoute (synthèse vocale), orthographe.',
  lesson: {
    intro: 'Pour parler anglais, il faut d’abord des **mots** ! Apprends-les par **thèmes**, **écoute**-les et **répète**-les à voix haute.',
    rules: [
      { title: 'Colours', text: 'red, blue, green, yellow, black, white, pink, purple, brown, grey.', examples: ['a **red** apple (l’adjectif se place **avant** le nom et ne prend jamais de -s)'] },
      { title: 'Animals', text: 'dog, cat, horse, bird, fish, cow, pig, rabbit, mouse, bear, sheep.', examples: ['I have got a **dog**.'] },
      { title: 'Family', text: 'mother (mum), father (dad), sister, brother, grandmother, grandfather, aunt, uncle, son, daughter.', examples: ['This is my **sister**.'] },
      { title: 'School, food, body', text: 'pen, pencil, ruler, book, teacher… apple, bread, milk, cheese… head, hand, foot, eye, nose…', examples: ['I like **apples**.'] },
    ],
    pitfalls: [
      'En anglais, l’adjectif de couleur ne s’accorde pas : two red cars (pas « reds »).',
      'Attention aux pluriels irréguliers : mouse → mice, foot → feet, sheep → sheep.',
      'Les « faux amis » : « a pupil » = un élève (pas une pupille… enfin, pas seulement !).',
    ],
    tip: 'Colle des post-it en anglais sur les objets de ta chambre : door, window, bed, desk…',
  },
  generators: [genFrEn, genEnFr, genEcrire, genEcoute, genDicteeMot, genCategorie],
};
