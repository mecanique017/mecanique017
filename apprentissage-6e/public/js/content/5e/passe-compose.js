// 5e – Français : le passé composé (auxiliaires être / avoir, accord du participe passé avec être).
import { pick, shuffle } from '../../core/utils.js';

const AVOIR = [['manger', 'mangé'], ['finir', 'fini'], ['prendre', 'pris'], ['faire', 'fait'], ['voir', 'vu'], ['dire', 'dit'], ['pouvoir', 'pu'], ['jouer', 'joué'], ['écrire', 'écrit'], ['lire', 'lu']];
const ETRE = [['aller', 'allé'], ['venir', 'venu'], ['partir', 'parti'], ['arriver', 'arrivé'], ['tomber', 'tombé'], ['entrer', 'entré'], ['rester', 'resté'], ['sortir', 'sorti'], ['naître', 'né'], ['monter', 'monté']];
const AUX = { avoir: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], etre: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'] };
// [sujet affiché, personne, genre f ?, pluriel ?]
const SUJETS = [['J’', 0, false, false], ['Tu', 1, false, false], ['Il', 2, false, false], ['Elle', 2, true, false], ['Nous', 3, false, true], ['Vous', 4, false, true], ['Ils', 5, false, true], ['Elles', 5, true, true], ['Léa', 2, true, false], ['Mes cousins', 5, false, true], ['Mes sœurs', 5, true, true]];
const COMPL = { manger: 'une pomme', finir: 'ses devoirs', prendre: 'le bus', faire: 'du vélo', voir: 'un film', dire: 'la vérité', pouvoir: 'venir', jouer: 'au foot', écrire: 'une lettre', lire: 'un roman', aller: 'au stade', venir: 'nous voir', partir: 'en vacances', arriver: 'en retard', tomber: 'dans l’escalier', entrer: 'dans la classe', rester: 'à la maison', sortir: 'du collège', naître: 'en 2015', monter: 'au grenier' };

function build(rng, withEtre) {
  const [inf, pp] = pick(rng, withEtre ? ETRE : AVOIR);
  const [sujet, p, f, pl] = pick(rng, SUJETS);
  const aux = withEtre ? AUX.etre[p] : AUX.avoir[p];
  const accord = withEtre ? pp + (f ? 'e' : '') + (pl ? 's' : '') : pp;
  const elision = sujet === 'J’' && withEtre ? 'Je ' : sujet === 'J’' ? 'J’' : sujet + ' ';
  const auxShown = sujet === 'J’' && withEtre ? 'suis' : aux;
  return { inf, pp, sujet: elision, aux: auxShown, accord, withEtre, f, pl, compl: COMPL[inf] };
}

function genConjuguer(rng, level) {
  const x = build(rng, rng() < (level === 1 ? 0.3 : 0.55));
  const answer = `${x.aux} ${x.accord}`;
  return {
    type: 'trous', notion: x.withEtre ? 'Passé composé avec être' : 'Passé composé avec avoir', question: `Conjugue « ${x.inf} » au passé composé.`,
    text: `${x.sujet}___ ${x.compl}.`, answers: [[answer]],
    hint: x.withEtre ? 'Ce verbe se conjugue avec ÊTRE : le participe passé s’accorde avec le sujet (e au féminin, s au pluriel).' : 'Ce verbe se conjugue avec AVOIR : le participe passé ne s’accorde pas avec le sujet.',
    explanation: `${x.sujet}${answer} ${x.compl}. ${x.withEtre ? `Avec être, on accorde avec le sujet : « ${x.accord} »${x.f || x.pl ? ` (${[x.f ? 'féminin' : '', x.pl ? 'pluriel' : ''].filter(Boolean).join(' ')})` : ''}.` : 'Avec avoir, pas d’accord avec le sujet.'}`,
  };
}

function genAuxiliaire(rng) {
  const etre = rng() < 0.5;
  // « monter » et « sortir » peuvent aussi se conjuguer avec avoir (j’ai monté les valises) : exclus de cette question.
  const [inf] = pick(rng, etre ? ETRE.filter((v) => !['monter', 'sortir'].includes(v[0])) : AVOIR);
  const choices = ['être', 'avoir'];
  return {
    type: 'qcm', notion: 'Choisir l’auxiliaire', question: `Au passé composé, « ${inf} » se conjugue avec quel auxiliaire ?`, choices, answer: etre ? 0 : 1,
    hint: 'Les verbes de mouvement ou de changement d’état (aller, venir, partir, arriver, tomber, naître…) prennent souvent ÊTRE.',
    explanation: `« ${inf} » se conjugue avec ${etre ? 'être' : 'avoir'} : ${etre ? 'je suis' : 'j’ai'} ${(etre ? ETRE : AVOIR).find((v) => v[0] === inf)[1]}.`,
  };
}

function genAccordVF(rng) {
  const x = build(rng, true);
  const wrong = x.pp + (x.f ? '' : 'e') + (x.pl ? '' : 's');
  const truth = rng() < 0.5;
  const shown = truth ? x.accord : wrong === x.accord ? x.pp : wrong;
  const good = 'Avec l’auxiliaire être, le participe passé s’accorde avec le sujet.';
  const justifications = shuffle(rng, [good, 'Le participe passé ne s’accorde jamais.', 'Avec être, le participe passé s’accorde avec le complément.']);
  return {
    type: 'vraifaux', notion: 'Accord du participe passé', statement: `« ${x.sujet}${x.aux} ${shown} ${x.compl}. » est bien écrit.`, answer: shown === x.accord,
    question: 'Vrai ou faux ? Choisis ensuite la règle.', justifications, justificationAnswer: justifications.indexOf(good),
    hint: 'Qui est le sujet ? Est-il masculin ou féminin, singulier ou pluriel ?',
    explanation: `On écrit « ${x.sujet}${x.aux} ${x.accord} ». ${good}`,
  };
}

export default {
  id: '5e-passe-compose',
  subject: '5e',
  subjectName: 'Français (5e)',
  domain: 'Français 5e',
  title: 'Le passé composé',
  emoji: '⏮️',
  color: '#e17055',
  summary: 'Programme de 5e (consolidation) : passé composé, choix de l’auxiliaire être ou avoir, accord du participe passé avec être.',
  lesson: {
    intro: 'Le **passé composé** raconte une action passée et terminée. C’est un temps **composé** : un **auxiliaire** (être ou avoir) au présent + le **participe passé** du verbe.',
    rules: [
      { title: 'Avec avoir', text: 'La plupart des verbes : **avoir au présent + participe passé**. Pas d’accord avec le sujet.', examples: ['Elles **ont mangé** une pomme.'] },
      { title: 'Avec être', text: 'Verbes de mouvement ou de changement d’état : aller, venir, partir, arriver, entrer, sortir, monter, tomber, rester, naître…', examples: ['Il **est parti**.'] },
      { title: 'L’accord avec être', text: 'Avec **être**, le participe passé **s’accorde avec le sujet** : +e au féminin, +s au pluriel.', examples: ['Léa est allé**e**.', 'Mes sœurs sont venu**es**.'] },
    ],
    pitfalls: ['« Ils ont mangé » : pas d’accord avec avoir.', 'Participes irréguliers : pris, fait, vu, dit, écrit, lu, né.'],
    tip: 'Pour trouver le participe passé, mets le verbe après « j’ai » ou « je suis » : j’ai pris, je suis venu.',
  },
  generators: [genConjuguer, genConjuguer, genAuxiliaire, genAccordVF],
};
