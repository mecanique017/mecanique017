// ⚽ Français du foot : accords, conjugaison, homophones, vocabulaire, récit de match.
import { pick, shuffle, sample, capitalize } from '../../core/utils.js';
import { conjugate } from '../francais/conjugaison-engine.js';

// [sujet] {verbe} complément — p = personne (0..5)
const FRAMES = [
  { t: '[Les supporters] {chanter} dans la tribune.', p: 5 },
  { t: '[Le gardien] {plonger} sur sa gauche.', p: 2 },
  { t: '[Les joueurs de l’équipe] {écouter} leur entraîneur.', p: 5, trap: 'Le noyau du sujet est « joueurs » (pluriel), pas « équipe ».' },
  { t: '[L’arbitre] {siffler} un penalty.', p: 2 },
  { t: '[Toi et ton frère] {jouer} au foot le samedi.', p: 4, trap: '« Toi et ton frère », c’est « vous ».' },
  { t: '[Mes coéquipiers et moi] {gagner} le tournoi.', p: 3, trap: '« Mes coéquipiers et moi », c’est « nous ».' },
  { t: '[Le capitaine des Bleus] {porter} le brassard.', p: 2, trap: 'Le noyau du sujet est « capitaine » (singulier).' },
  { t: '[Les attaquants] {marquer} trois buts.', p: 5 },
  { t: 'Dans les tribunes {crier} [des milliers de spectateurs].', p: 5, trap: 'Le sujet est inversé : qui est-ce qui crie ? Des milliers de spectateurs.' },
  { t: '[L’entraîneur] les {encourager} pendant la mi-temps.', p: 2, trap: '« les » est un pronom placé devant le verbe, pas le sujet.' },
];

const RECIT = [
  ['Il pleuvait sur le stade. Soudain, l’attaquant ___ une frappe puissante.', 'déclencha', 'déclenchait', 'ps', '« Soudain » annonce une action brève de premier plan.'],
  ['Chaque samedi, Malik ___ au stade avec son père.', 'allait', 'alla', 'imp', '« Chaque samedi » exprime une habitude.'],
  ['À la 89e minute, le gardien ___ et arrêta le penalty.', 'plongea', 'plongeait', 'ps', 'Les actions s’enchaînent : premier plan.'],
  ['Les supporters ___ depuis le début du match quand le but arriva.', 'chantaient', 'chantèrent', 'imp', 'Action en cours, en arrière-plan.'],
  ['Le terrain ___ boueux et glissant.', 'était', 'fut', 'imp', 'C’est une description du décor.'],
  ['Tout à coup, l’arbitre ___ la fin du match.', 'siffla', 'sifflait', 'ps', '« Tout à coup » : action soudaine.'],
];

const HOMO = [
  ['L’arbitre ___ sifflé la fin du match.', 'a', ['a', 'à']], ['Le ballon passe ___ Inès.', 'à', ['a', 'à']],
  ['Le gardien ___ très concentré.', 'est', ['et', 'est']], ['Enzo ___ Lucas jouent en défense.', 'et', ['et', 'est']],
  ['Les joueurs ___ fatigués après le match.', 'sont', ['son', 'sont']], ['Yanis lace ___ crampon.', 'son', ['son', 'sont']],
  ['Les Bleus ___ gagné le match.', 'ont', ['on', 'ont']], ['Ce soir, ___ regarde la finale.', 'on', ['on', 'ont']],
  ['Le capitaine lève ___ bras vers le ciel.', 'ses', ['ces', 'ses']], ['Regarde ___ magnifiques buts !', 'ces', ['ces', 'ses']],
];

const FOOT_WORDS = ['ballon', 'arbitre', 'gardien', 'penalty', 'crampons', 'pelouse', 'but', 'corner', 'tribune', 'maillot', 'hors-jeu', 'coéquipier'];
const OTHER_WORDS = ['casserole', 'nuage', 'cartable', 'violon', 'coquillage', 'château', 'chenille', 'arrosoir'];

const TEXTE = {
  title: 'La finale des Comètes',
  text: `Le grand jour était enfin arrivé. Sur la pelouse du stade municipal, les Comètes de Malik affrontaient les Aigles, invaincus depuis le début de la saison.
Dès le coup d’envoi, les Aigles attaquèrent. À la dixième minute, leur avant-centre trompa le gardien d’une frappe en pleine lucarne. Malik serra les poings : « On ne lâche rien ! » cria-t-il à ses coéquipiers.
En seconde mi-temps, les Comètes jouèrent enfin collectif. Sofia déborda sur l’aile droite et centra au second poteau : Malik reprit le ballon de la tête. Un partout !
Il fallut une séance de tirs au but pour départager les deux équipes. Le gardien des Comètes arrêta le dernier tir. Les joueurs coururent vers lui en hurlant de joie, et même les Aigles vinrent les féliciter.`,
  questions: [
    { type: 'qcm', question: 'Contre quelle équipe jouent les Comètes ?', choices: ['les Aigles', 'les Tonnerres', 'les Bleus', 'les Étoiles'], answer: 0, hint: 'Relis la première phrase du deuxième paragraphe… ou la fin du premier !', explanation: 'Les Comètes affrontent les Aigles, invaincus depuis le début de la saison.' },
    { type: 'qcm', question: 'Que ressent Malik quand il « serre les poings » après le premier but ?', choices: ['de la détermination', 'de l’ennui', 'de la joie', 'de la peur du ballon'], answer: 0, hint: 'Que crie-t-il juste après ?', explanation: '« On ne lâche rien ! » : Malik est déterminé à revenir au score. C’est une information implicite.' },
    { type: 'qcm', question: 'Qui fait la passe décisive pour l’égalisation ?', choices: ['Sofia', 'Malik', 'le gardien', 'l’avant-centre des Aigles'], answer: 0, hint: 'Cherche qui « centra au second poteau ».', explanation: 'Sofia déborde et centre ; Malik marque de la tête.' },
    { type: 'vraifaux', statement: 'Les Aigles sont mauvais perdants à la fin du match.', answer: false, justifications: ['Ils viennent féliciter les Comètes.', 'Ils quittent le stade en colère.', 'Le texte ne parle pas d’eux à la fin.'], justificationAnswer: 0, hint: 'Relis la dernière phrase.', explanation: '« Même les Aigles vinrent les féliciter » : ils sont fair-play.' },
    { type: 'qcm', question: 'Que signifie « départager les deux équipes » ?', choices: ['désigner un vainqueur', 'mélanger les joueurs', 'arrêter le match', 'changer d’arbitre'], answer: 0, hint: 'Après un match nul, il faut bien que quelqu’un gagne la finale…', explanation: 'Départager = faire la différence entre deux équipes à égalité, désigner un gagnant.' },
    { type: 'trous', question: 'Complète avec un mot du texte.', text: 'Malik égalise en reprenant le ballon de la ___.', answers: [['tête']], hint: 'Ce n’est pas avec le pied !', explanation: '« Malik reprit le ballon de la tête. »' },
  ],
  events: ['Les Aigles ouvrent le score.', 'Malik encourage ses coéquipiers.', 'Malik égalise de la tête.', 'Le gardien arrête le dernier tir au but.', 'Les Aigles félicitent les Comètes.'],
};

function display(f, verb) { return capitalize(f.t.replace(/\[([^\]]+)\]/, '$1').replace(/\{[^}]+\}/, verb)); }

function genAccord(rng) {
  const f = pick(rng, FRAMES);
  const inf = f.t.match(/\{([^}]+)\}/)[1];
  const form = conjugate(inf, 'present', f.p);
  const subject = f.t.match(/\[([^\]]+)\]/)[1];
  return {
    type: 'trous', notion: 'Accord sujet-verbe', question: `Conjugue le verbe « ${inf} » au présent.`,
    text: display(f, `___ (${inf})`), answers: [[form]],
    hint: 'Qui est-ce qui fait l’action ? Trouve le sujet, puis remplace-le par un pronom.',
    explanation: `Le sujet est « ${subject} », donc « ${form} ». ${f.trap || ''}`.trim(),
  };
}

function genRecit(rng) {
  const [text, good, other, kind, why] = pick(rng, RECIT);
  return {
    type: 'trous', notion: 'Imparfait ou passé simple ?', question: 'Choisis le temps qui convient dans ce récit de match.',
    text, answers: [[good]], choices: shuffle(rng, [good, other]),
    hint: 'Action brève et soudaine → passé simple. Décor, habitude, action qui dure → imparfait.',
    explanation: `« ${good} » (${kind === 'ps' ? 'passé simple' : 'imparfait'}). ${why}`,
  };
}

function genHomophone(rng) {
  const [text, ans, pair] = pick(rng, HOMO);
  const tips = { a: '« a » = avait', 'à': '« à » ne se remplace pas par « avait »', est: '« est » = était', et: '« et » = et puis', sont: '« sont » = étaient', son: '« son » = mon / ton', ont: '« ont » = avaient', on: '« on » = il', ses: '« ses » = les siens', ces: '« ces » = ceux-là' };
  return {
    type: 'trous', notion: `Homophones ${pair.join('/')}`, question: 'Choisis le bon homophone.', text, answers: [[ans]], choices: shuffle(rng, pair),
    hint: 'Fais le test de remplacement : avait, était, étaient, avaient, mon/ton…',
    explanation: `On écrit « ${ans} » : ${tips[ans]}.`,
  };
}

function genChamp(rng) {
  const good = sample(rng, FOOT_WORDS, 4), bad = sample(rng, OTHER_WORDS, 3);
  const tokens = shuffle(rng, [...good, ...bad]);
  return {
    type: 'identification', notion: 'Champ lexical', question: 'Clique sur tous les mots du champ lexical du football.', tokens,
    targets: tokens.map((t, i) => (good.includes(t) ? i : -1)).filter((i) => i >= 0),
    hint: 'Lesquels entends-tu pendant un match ?', explanation: `Champ lexical du football : ${good.join(', ')}.`,
  };
}

function withText(ex) { return { notion: 'Compréhension', ...ex, passage: TEXTE.text, passageTitle: TEXTE.title }; }
function genLecture(rng) {
  if (rng() < 0.2) return withText({ type: 'ordre', notion: 'Chronologie du récit', question: 'Remets les événements du match dans l’ordre.', items: TEXTE.events, separator: ' → ', hint: 'Suis le texte paragraphe par paragraphe.', explanation: TEXTE.events.join(' → ') });
  const q = pick(rng, TEXTE.questions);
  if (q.type === 'qcm') { const c = shuffle(rng, q.choices); return withText({ ...q, choices: c, answer: c.indexOf(q.choices[q.answer]) }); }
  return withText({ ...q });
}

export default {
  id: 'foot-francais',
  subject: 'foot',
  subjectName: 'Français',
  domain: 'Français du foot',
  title: 'Le français du foot',
  emoji: '📣',
  color: '#2e7d32',
  summary: 'Français de 6e en contexte football : accord sujet-verbe, imparfait et passé simple dans un récit de match, homophones grammaticaux, champ lexical du football, compréhension d’un récit de match original.',
  lesson: {
    intro: 'Les commentateurs sportifs sont des champions de la langue ! Pour raconter un match, il faut bien **accorder**, bien **conjuguer** et choisir les bons **mots**.',
    rules: [
      { title: 'Accorder le verbe', text: 'Trouve le **sujet** : « Qui est-ce qui + verbe ? ».', examples: ['Les supporters chant**ent**.', 'Dans les tribunes crient **des milliers de spectateurs** (sujet inversé).'] },
      { title: 'Raconter un match au passé', text: '**Imparfait** pour le décor et les habitudes, **passé simple** pour les actions qui font avancer le match.', examples: ['Il pleuvait (décor). Soudain, l’attaquant frappa (action).'] },
      { title: 'Les homophones', text: '**a / à**, **et / est**, **son / sont**, **on / ont**, **ces / ses** : fais le test de remplacement.', examples: ['L’arbitre **a** (avait) sifflé.'] },
      { title: 'Le champ lexical du foot', text: 'ballon, arbitre, gardien, penalty, corner, pelouse, tribune, hors-jeu…', examples: [] },
    ],
    pitfalls: [
      '« L’équipe » est un nom singulier : l’équipe gagne (mais les joueurs de l’équipe gagnent).',
      '« Ils ont gagné » (avaient) ≠ « on a gagné » (il a).',
    ],
    tip: 'Entraîne-toi à commenter un match à voix haute, au passé simple : « Il prit le ballon, dribbla deux joueurs et marqua ! »',
  },
  generators: [genAccord, genAccord, genRecit, genHomophone, genChamp, genLecture],
};
