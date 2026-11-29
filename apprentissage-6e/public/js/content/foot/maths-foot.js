// ⚽ Maths du foot : le programme de 6e (calcul, proportionnalité, mesures, fractions…) dans des situations de football.
import { pick, randInt, buildChoices, fmt, round } from '../../core/utils.js';

// Joueurs et clubs inventés (les vrais changent de club : les exercices resteraient faux).
export const JOUEURS = ['Malik', 'Enzo', 'Yanis', 'Lucas', 'Noah', 'Inès', 'Sofia', 'Adam', 'Léa', 'Ibrahim'];
export const CLUBS = ['FC Les Aigles', 'AS Tonnerre', 'Olympique Riviera', 'US Comètes', 'Racing Étoile', 'Sporting Océan'];

function genPoints(rng, level) {
  const club = pick(rng, CLUBS);
  const v = randInt(rng, 2, level === 1 ? 8 : 20), n = randInt(rng, 0, level === 1 ? 4 : 10), d = randInt(rng, 0, 8);
  const pts = 3 * v + n;
  return {
    type: 'trous', notion: 'Calcul : points au classement',
    question: 'Une victoire rapporte 3 points, un match nul 1 point, une défaite 0 point.',
    text: `${club} a ${v} victoires, ${n} nuls et ${d} défaites. Total : ___ points.`, answers: [[String(pts)]],
    hint: 'Multiplie le nombre de victoires par 3, puis ajoute le nombre de nuls.',
    explanation: `${v} × 3 + ${n} × 1 + ${d} × 0 = ${3 * v} + ${n} = ${pts} points.`,
  };
}

function genTerrain(rng, level) {
  const L = randInt(rng, 100, 110), l = randInt(rng, 64, 75);
  const aire = rng() < 0.5 && level >= 2;
  return {
    type: 'trous', notion: aire ? 'Aire' : 'Périmètre',
    question: aire ? 'Quelle est l’aire de ce terrain de football rectangulaire ?' : 'Un joueur fait le tour complet du terrain en longeant les lignes. Quelle distance parcourt-il ?',
    figure: { kind: 'rect', w: L, h: l, unit: 'm' },
    text: aire ? 'Aire = ___ m²' : 'Distance = ___ m', answers: [[fmt(aire ? L * l : 2 * (L + l))]],
    hint: aire ? 'Aire du rectangle = longueur × largeur.' : 'Le tour du terrain, c’est son périmètre : 2 × (longueur + largeur).',
    explanation: aire ? `${L} × ${l} = ${fmt(L * l)} m².` : `2 × (${L} + ${l}) = 2 × ${L + l} = ${2 * (L + l)} m.`,
  };
}

function genDureeMatch(rng) {
  const h = randInt(rng, 14, 20), m = pick(rng, [0, 15, 30, 45]);
  const a1 = randInt(rng, 1, 4), a2 = randInt(rng, 2, 7);
  const total = h * 60 + m + 45 + a1 + 15 + 45 + a2; // 2 × 45 min + 15 min de pause + arrêts de jeu
  const hf = Math.floor(total / 60), mf = total % 60;
  return {
    type: 'trous', notion: 'Durées',
    question: 'Un match = 2 mi-temps de 45 min, avec 15 min de pause entre les deux.',
    text: `Coup d’envoi à ${h} h ${String(m).padStart(2, '0')}. L’arbitre ajoute ${a1} min en 1re mi-temps et ${a2} min en 2e. Fin du match : ___ h ___ min.`,
    answers: [[String(hf)], [String(mf), String(mf).padStart(2, '0')]],
    hint: `Additionne : 45 + ${a1} + 15 + 45 + ${a2} = ${45 + a1 + 15 + 45 + a2} min, puis ajoute cette durée à l’heure du coup d’envoi.`,
    explanation: `Durée totale : ${45 + a1 + 15 + 45 + a2} min = ${Math.floor((45 + a1 + 15 + 45 + a2) / 60)} h ${(45 + a1 + 15 + 45 + a2) % 60} min. ${h} h ${String(m).padStart(2, '0')} + cette durée = ${hf} h ${String(mf).padStart(2, '0')}.`,
  };
}

function genPourcentTirs(rng, level) {
  const p = pick(rng, level === 1 ? [50, 25, 10] : [10, 20, 25, 50, 75]);
  const tirs = { 50: 2, 25: 4, 10: 10, 20: 5, 75: 4 }[p] * randInt(rng, 2, 8);
  const j = pick(rng, JOUEURS);
  return {
    type: 'trous', notion: 'Pourcentages',
    question: 'Calcule le nombre de tirs cadrés.', text: `${j} a tenté ${tirs} tirs cette saison. ${p} % étaient cadrés, soit ___ tirs.`,
    answers: [[String((tirs * p) / 100)]],
    hint: { 50: '50 %, c’est la moitié.', 25: '25 %, c’est le quart.', 10: '10 %, on divise par 10.', 20: '20 %, c’est 2 × 10 %.', 75: '75 %, ce sont les trois quarts.' }[p],
    explanation: `${p} % de ${tirs} = ${tirs} × ${p} ÷ 100 = ${(tirs * p) / 100} tirs cadrés.`,
  };
}

function genMaillots(rng, level) {
  const prix = level === 1 ? randInt(rng, 10, 30) : round(randInt(rng, 30, 90) / 2, 1);
  const n1 = randInt(rng, 2, 5), n2 = randInt(rng, 6, 15);
  return {
    type: 'trous', notion: 'Proportionnalité',
    question: 'Le prix est proportionnel au nombre de maillots.',
    text: `${n1} maillots du club coûtent ${fmt(prix * n1)} €. ${n2} maillots coûtent ___ €.`, answers: [[fmt(round(prix * n2, 2))]],
    hint: `Calcule d’abord le prix d’un seul maillot : ${fmt(prix * n1)} ÷ ${n1}.`,
    explanation: `1 maillot = ${fmt(prix)} €, donc ${n2} maillots = ${fmt(prix)} × ${n2} = ${fmt(round(prix * n2, 2))} €.`,
  };
}

function genDistance(rng) {
  const km = round(randInt(rng, 85, 135) / 10, 1);
  const j = pick(rng, JOUEURS);
  return {
    type: 'trous', notion: 'Conversions',
    question: 'Convertis en mètres.', text: `Pendant le match, ${j} a couru ${fmt(km)} km, soit ___ m.`, answers: [[fmt(km * 1000)]],
    hint: '1 km = 1 000 m : on multiplie par 1 000.',
    explanation: `${fmt(km)} km = ${fmt(km)} × 1 000 = ${fmt(round(km * 1000, 0))} m.`,
  };
}

function genFractionMatch(rng) {
  const [n, d] = pick(rng, [[1, 2], [1, 3], [2, 3], [1, 6], [5, 6], [1, 9], [4, 9], [1, 10], [7, 10]]);
  return {
    type: 'trous', notion: 'Fraction d’une quantité',
    question: 'Un match dure 90 minutes (sans les arrêts de jeu).', text: `Les ${n}/${d} du match se sont écoulés : cela fait ___ minutes.`,
    answers: [[String((90 / d) * n)]],
    hint: `Divise 90 par ${d}, puis multiplie par ${n}.`,
    explanation: `90 ÷ ${d} = ${90 / d}, puis ${90 / d} × ${n} = ${(90 / d) * n} minutes.`,
  };
}

function genEquipes(rng) {
  const t = pick(rng, [5, 7, 11]);
  const n = t * randInt(rng, 2, 6) + randInt(rng, 0, t - 1);
  const q = Math.floor(n / t), r = n % t;
  return {
    type: 'trous', notion: 'Division euclidienne',
    question: `Au tournoi, on forme des équipes de ${t} joueurs.`, text: `Il y a ${n} enfants : on forme ___ équipes complètes et il reste ___ remplaçants.`,
    answers: [[String(q)], [String(r)]],
    hint: `Effectue la division euclidienne de ${n} par ${t}.`,
    explanation: `${n} = ${t} × ${q} + ${r} : ${q} équipes et ${r} remplaçant${r > 1 ? 's' : ''}.`,
  };
}

function genSprint(rng) {
  const a = round(randInt(rng, 420, 520) / 100, 2);
  let b = round(a + pick(rng, [-0.08, 0.08, -0.3, 0.3, 0.05]), 2);
  const j1 = pick(rng, JOUEURS), j2 = pick(rng, JOUEURS.filter((x) => x !== j1));
  const sa = fmt(a), sb = b * 10 === Math.round(b * 10) ? fmt(b) : fmt(b);
  const fastest = a < b ? j1 : j2;
  const choices = [j1, j2];
  return {
    type: 'qcm', notion: 'Comparer des décimaux',
    question: `Sur 30 m, ${j1} met ${sa} s et ${j2} met ${sb} s. Qui est le plus rapide ?`, choices, answer: choices.indexOf(fastest),
    hint: 'Le plus rapide est celui qui met le MOINS de temps. Compare les unités, puis les dixièmes, puis les centièmes.',
    explanation: `${a < b ? sa : sb} < ${a < b ? sb : sa} : ${fastest} met moins de temps, il est donc le plus rapide.`,
  };
}

function genScore(rng) {
  const a = randInt(rng, 0, 5), b = randInt(rng, 0, 5);
  const c1 = pick(rng, CLUBS), c2 = pick(rng, CLUBS.filter((x) => x !== c1));
  const res = a > b ? `${c1} a gagné` : a < b ? `${c2} a gagné` : 'match nul';
  const { choices, answer } = buildChoices(rng, String(a + b), [String(a + b + 1), String(Math.abs(a - b)), String(a * b === a + b ? a + b + 2 : a * b)], 4);
  return {
    type: 'qcm', notion: 'Calcul mental',
    question: `Score final : ${c1} ${a} – ${b} ${c2} (${res}). Combien de buts ont été marqués en tout ?`, choices, answer,
    hint: 'Additionne les buts des deux équipes.',
    explanation: `${a} + ${b} = ${a + b} buts au total.`,
  };
}

export default {
  id: 'foot-maths',
  subject: 'foot',
  subjectName: 'Mathématiques',
  domain: 'Maths du foot',
  title: 'Les maths du foot',
  emoji: '🧮',
  color: '#1e8e3e',
  summary: 'Programme de maths de 6e en contexte football : points au classement, périmètre et aire du terrain, durée d’un match, pourcentages de tirs, proportionnalité, conversions, fractions du temps de jeu, division euclidienne, comparer des décimaux.',
  lesson: {
    intro: 'Le foot est rempli de maths ! Les entraîneurs et les analystes calculent sans arrêt : points, distances, pourcentages, temps de jeu…',
    rules: [
      { title: 'Le classement', text: 'Victoire = **3 points**, nul = **1 point**, défaite = **0**. Points = 3 × victoires + nuls.', examples: ['10 victoires et 4 nuls : 3 × 10 + 4 = 34 points'] },
      { title: 'Le terrain', text: 'Un terrain mesure environ **105 m × 68 m**. Le **périmètre** est le tour (2 × (L + l)), l’**aire** la surface (L × l).', examples: ['Périmètre : 2 × 173 = 346 m', 'Aire : 7 140 m²'] },
      { title: 'Le temps de jeu', text: '2 mi-temps de **45 min** + **15 min** de pause + les **arrêts de jeu**.', examples: ['2/3 du match = 90 ÷ 3 × 2 = 60 min'] },
      { title: 'Les statistiques', text: '**Pourcentages** de tirs cadrés, **distances** en km et en m, **temps** de sprint avec des décimaux.', examples: ['50 % de 12 tirs = 6 tirs', '10,8 km = 10 800 m'] },
    ],
    pitfalls: [
      'Au sprint, le plus rapide est celui qui a le temps le PLUS PETIT.',
      'Le périmètre s’exprime en m, l’aire en m².',
      'Ne mélange pas les heures et les minutes : 60 min = 1 h.',
    ],
    tip: 'Regarde un match avec un œil de statisticien : compte les tirs, calcule les pourcentages !',
  },
  generators: [genPoints, genTerrain, genDureeMatch, genPourcentTirs, genMaillots, genDistance, genFractionMatch, genEquipes, genSprint, genScore],
};
