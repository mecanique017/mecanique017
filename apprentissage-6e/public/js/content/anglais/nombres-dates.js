// Anglais – Nombres, jours, mois, heure.
import { pick, randInt, buildChoices } from '../../core/utils.js';

const UNITS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** 0 → 100 en lettres (forty-two). */
export function numberToWords(n) {
  if (n === 100) return 'one hundred';
  if (n < 20) return UNITS[n];
  const t = TENS[Math.floor(n / 10)], u = n % 10;
  return u ? `${t}-${UNITS[u]}` : t;
}

const DAYS = [['lundi', 'Monday'], ['mardi', 'Tuesday'], ['mercredi', 'Wednesday'], ['jeudi', 'Thursday'], ['vendredi', 'Friday'], ['samedi', 'Saturday'], ['dimanche', 'Sunday']];
const MONTHS = [['janvier', 'January'], ['février', 'February'], ['mars', 'March'], ['avril', 'April'], ['mai', 'May'], ['juin', 'June'], ['juillet', 'July'], ['août', 'August'], ['septembre', 'September'], ['octobre', 'October'], ['novembre', 'November'], ['décembre', 'December']];

function genEcrireNombre(rng, level) {
  const n = level === 1 ? randInt(rng, 0, 20) : randInt(rng, 13, 100);
  const w = numberToWords(n);
  return {
    type: 'trous', notion: 'Les nombres', question: 'Écris ce nombre en lettres, en anglais.', text: `${n} = ___`,
    answers: [[w, w.replace('-', ' ')]],
    hint: n > 20 && n % 10 ? 'Dizaine + trait d’union + unité : twenty-one, thirty-five…' : '13 à 19 se terminent par -teen ; les dizaines par -ty.',
    explanation: `${n} = ${w}.`,
  };
}

function genLireNombre(rng, level) {
  const n = level === 1 ? randInt(rng, 11, 20) : randInt(rng, 13, 99);
  const traps = [n + 10, n - 10, n % 10 ? (n % 10) * 10 + Math.floor(n / 10) : n + 1, n < 20 ? (n - 10) * 10 : n + 1].filter((x) => x >= 0 && x <= 100 && x !== n);
  const { choices, answer } = buildChoices(rng, String(n), traps.map(String), 4);
  return {
    type: 'qcm', notion: 'Les nombres', question: `Quel nombre entends-tu ? 🎧`, choices, answer,
    audio: { text: numberToWords(n), lang: 'en-GB' },
    hint: 'Attention : -teen (13 à 19) et -ty (20, 30, 40…) se ressemblent ! Écoute bien la fin du mot.',
    explanation: `« ${numberToWords(n)} » = ${n}.`,
  };
}

function genJour(rng) {
  const [fr, eng] = pick(rng, DAYS);
  const { choices, answer } = buildChoices(rng, eng, DAYS.map((d) => d[1]), 4);
  return {
    type: 'qcm', notion: 'Les jours', question: `Comment dit-on « ${fr} » en anglais ?`, choices, answer,
    hint: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.',
    explanation: `${fr} = ${eng}. En anglais, les jours prennent toujours une majuscule !`,
  };
}

function genMois(rng) {
  const [fr, eng] = pick(rng, MONTHS);
  return {
    type: 'trous', notion: 'Les mois', question: 'Écris le mois en anglais.', text: `${fr} → ___`, answers: [[eng]],
    hint: `Il commence par « ${eng[0]} ».`,
    explanation: `${fr} = ${eng} (avec une majuscule en anglais).`,
  };
}

function genOrdre(rng, level) {
  if (level === 1 || rng() < 0.5) {
    return { type: 'ordre', notion: 'Les jours', question: 'Remets les jours de la semaine dans l’ordre (du lundi au dimanche).', items: DAYS.map((d) => d[1]), separator: ' → ', hint: 'La semaine commence par Monday.', explanation: DAYS.map((d) => d[1]).join(', ') + '.' };
  }
  const start = randInt(rng, 0, 7);
  const items = MONTHS.slice(start, start + 5).map((m) => m[1]);
  return { type: 'ordre', notion: 'Les mois', question: 'Remets ces mois dans l’ordre de l’année.', items, separator: ' → ', hint: 'Pense aux mois en français : janvier, février, mars…', explanation: items.join(', ') + '.' };
}

function genHeure(rng) {
  const h = randInt(rng, 1, 12);
  const m = pick(rng, [0, 15, 30, 45]);
  const hn = numberToWords(h), next = numberToWords(h === 12 ? 1 : h + 1);
  const good = { 0: `It’s ${hn} o’clock.`, 15: `It’s quarter past ${hn}.`, 30: `It’s half past ${hn}.`, 45: `It’s quarter to ${next}.` }[m];
  const pool = [`It’s ${hn} o’clock.`, `It’s quarter past ${hn}.`, `It’s half past ${hn}.`, `It’s quarter to ${hn}.`, `It’s quarter to ${next}.`, `It’s half past ${next}.`];
  const { choices, answer } = buildChoices(rng, good, pool, 4);
  return {
    type: 'qcm', notion: 'L’heure', question: `Il est ${h} h ${m ? String(m).padStart(2, '0') : '00'}. Comment le dit-on en anglais ?`, choices, answer,
    hint: 'o’clock = pile ; quarter past = et quart ; half past = et demie ; quarter to = moins le quart (de l’heure suivante !).',
    explanation: `${h} h ${String(m).padStart(2, '0')} → « ${good} »`,
  };
}

export default {
  id: 'ang-nombres',
  subject: 'anglais',
  subjectName: 'Anglais',
  domain: 'Vocabulaire',
  title: 'Numbers, days and time',
  emoji: '🕒',
  color: '#27ae60',
  summary: 'Anglais : nombres de 0 à 100 (écrire, comprendre à l’oral, -teen / -ty), jours de la semaine, mois de l’année, dire l’heure (o’clock, quarter past, half past, quarter to).',
  lesson: {
    intro: 'Les nombres, les jours, les mois et l’heure servent tous les jours : pour donner son âge, sa date d’anniversaire ou un rendez-vous.',
    rules: [
      { title: 'Les nombres', text: '1 à 12 : one, two, three… twelve. 13 à 19 : **-teen** (thirteen). Dizaines : **-ty** (twenty, thirty…). 21 : twenty**-**one (avec un trait d’union).', examples: ['15 = fifteen ; 50 = fifty ; 42 = forty-two'] },
      { title: 'Les jours', text: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday — toujours avec une **majuscule**.', examples: ['on Monday = lundi'] },
      { title: 'Les mois', text: 'January, February, March, April, May, June, July, August, September, October, November, December.', examples: ['My birthday is in May.'] },
      { title: 'L’heure', text: '**o’clock** (pile), **quarter past** (et quart), **half past** (et demie), **quarter to** (moins le quart).', examples: ['8 h 30 = It’s half past eight.', '8 h 45 = It’s quarter to nine.'] },
    ],
    pitfalls: [
      'forty s’écrit sans « u » (alors que four en a un).',
      'Ne confonds pas fifteen (15) et fifty (50) : écoute la fin du mot.',
      '« quarter to nine » = 8 h 45 (on enlève un quart d’heure à 9 h).',
    ],
    tip: 'Compte à voix haute en anglais en montant les escaliers : one, two, three…',
  },
  generators: [genEcrireNombre, genLireNombre, genJour, genMois, genOrdre, genHeure],
};
