// Terminale – Histoire : la guerre froide (1947-1991).
import { bankGenerators } from '../../bank.js';
import { dateGenerators } from '../outils.js';

const DATES = [
  { y: 1947, e: 'la doctrine Truman et le plan Marshall' },
  { y: 1949, e: 'la création de l’OTAN' },
  { y: 1955, e: 'la création du pacte de Varsovie' },
  { y: 1957, e: 'le lancement du satellite Spoutnik' },
  { y: 1961, e: 'la construction du mur de Berlin' },
  { y: 1962, e: 'la crise des missiles de Cuba' },
  { y: 1969, e: 'les premiers pas sur la Lune (Apollo 11)' },
  { y: 1989, e: 'la chute du mur de Berlin' },
  { y: 1991, e: 'la disparition de l’URSS' },
];

export default {
  id: 'hg-guerre-froide', subject: 'histoire-geo', subjectName: 'Histoire-Géographie', grade: 'Tle', track: 'tronc-commun', prerequisites: ['hg-guerre39'],
  domain: 'Histoire', title: 'La guerre froide', emoji: '🧱', color: '#5d6d7e',
  summary: '1947-1991 : un monde bipolaire (États-Unis / URSS), Berlin et l’Europe divisée, crises (Corée, Cuba), course aux armements et à l’espace, détente, fin de la guerre froide.',
  lesson: {
    intro: 'Après 1945, les **États-Unis** et l’**URSS** s’affrontent **sans guerre directe** entre eux : c’est la **guerre froide**. Deux modèles s’opposent : démocratie libérale et capitalisme d’un côté, communisme de l’autre.',
    rules: [
      { title: 'Un monde bipolaire', text: '**1947** : **doctrine Truman** (endiguer le communisme) et **plan Marshall** (aide à la reconstruction de l’Europe). Deux alliances militaires : l’**OTAN** (**1949**) et le **pacte de Varsovie** (**1955**). Un « **rideau de fer** » coupe l’Europe en deux.', examples: [] },
      { title: 'Berlin, symbole de la guerre froide', text: '**1948-1949** : **blocus de Berlin** par les Soviétiques, contourné par un pont aérien. **1961** : construction du **mur de Berlin**. Il tombe le **9 novembre 1989**.', examples: [] },
      { title: 'Crises et conflits périphériques', text: 'Les deux Grands s’affrontent indirectement : **guerre de Corée** (1950-1953), **guerre du Vietnam**. En **octobre 1962**, la **crise des missiles de Cuba** fait craindre une guerre nucléaire.', examples: [] },
      { title: 'Course aux armements et à l’espace, puis fin', text: 'Les deux puissances accumulent les **armes nucléaires** (équilibre de la terreur) et rivalisent dans l’espace (**Spoutnik**, 1957 ; **Apollo 11**, 1969). Après une période de **détente**, l’URSS s’affaiblit ; elle **disparaît en décembre 1991**.', examples: [] },
    ],
    pitfalls: ['« Froide » ne veut pas dire sans violence : il y a eu des guerres « chaudes » en Corée, au Vietnam, en Afghanistan…', 'Le mur de Berlin est construit en 1961 et tombe en 1989.', 'L’OTAN (1949) est antérieure au pacte de Varsovie (1955).'],
    tip: 'Fil rouge : 1947 début → 1961 mur → 1962 Cuba → 1989 chute du mur → 1991 fin de l’URSS.',
  },
  generators: [...dateGenerators(DATES, 'Repères 1947-1991'), ...bankGenerators({
    notion: 'Guerre froide',
    qcm: [
      { q: 'Quelles sont les deux superpuissances de la guerre froide ?', a: 'les États-Unis et l’URSS', d: ['la France et l’Allemagne', 'la Chine et le Japon', 'le Royaume-Uni et l’Inde'], e: 'Le monde devient bipolaire après 1945.' },
      { q: 'Qu’est-ce que le plan Marshall (1947) ?', a: 'une aide américaine à la reconstruction de l’Europe', d: ['une alliance militaire soviétique', 'un traité de paix avec le Japon', 'un plan de conquête spatiale'], e: 'Il vise aussi à freiner l’influence communiste.' },
      { q: 'Que se passe-t-il en octobre 1962 ?', a: 'la crise des missiles de Cuba', d: ['la chute du mur de Berlin', 'le blocus de Berlin', 'la création de l’OTAN'], e: 'Le monde frôle la guerre nucléaire.' },
      { q: 'Quand le mur de Berlin tombe-t-il ?', a: 'le 9 novembre 1989', d: ['le 13 août 1961', 'le 8 mai 1945', 'le 26 décembre 1991'], e: 'Sa chute annonce la fin de la guerre froide.' },
      { q: 'Quelle alliance militaire est créée en 1949 autour des États-Unis ?', a: 'l’OTAN', d: ['le pacte de Varsovie', 'l’ONU', 'l’Union européenne'], e: 'L’URSS répond par le pacte de Varsovie en 1955.' },
      { q: 'Pourquoi parle-t-on d’« équilibre de la terreur » ?', a: 'chaque camp possède assez d’armes nucléaires pour détruire l’autre', d: ['les deux camps sont alliés', 'il n’y a aucune arme', 'un seul camp a la bombe'], e: 'La dissuasion nucléaire évite l’affrontement direct.', l: 2 },
    ],
    vf: [
      { s: 'Pendant la guerre froide, les États-Unis et l’URSS se sont affrontés directement en Europe.', v: false, e: 'Ils s’affrontent indirectement (Corée, Vietnam…) et par la course aux armements.' },
      { s: 'Le mur de Berlin a été construit en 1961.', v: true, e: 'Il sépare Berlin-Est et Berlin-Ouest jusqu’en 1989.' },
      { s: 'L’URSS a disparu en 1991.', v: true, e: 'Elle est dissoute en décembre 1991.' },
      { s: 'Spoutnik, en 1957, est le premier satellite artificiel, lancé par les États-Unis.', v: false, e: 'Spoutnik est soviétique ; les États-Unis répondent avec la NASA et Apollo.' },
    ],
  })],
};
