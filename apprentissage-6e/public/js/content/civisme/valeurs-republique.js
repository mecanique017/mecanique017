// Civisme – Les valeurs de la République : devise, symboles, laïcité et neutralité, respect mutuel.
import { bankGenerators } from '../bank.js';
import { situation } from './situation.js';

export default {
  id: 'civ-valeurs',
  subject: 'civisme',
  subjectName: 'Civisme',
  domain: 'Valeurs de la République',
  grade: '6e',
  title: 'Les valeurs de la République',
  emoji: '🇫🇷',
  color: '#2c5fd6',
  summary: 'Liberté, Égalité, Fraternité ; les symboles de la République ; la laïcité qui garantit la liberté de conscience et la neutralité de l’école publique ; le respect mutuel.',
  lesson: {
    intro: 'La France est une **République**. Sa Constitution (article 1er) dit qu’elle est **indivisible, laïque, démocratique et sociale**. Ces valeurs permettent à des personnes très différentes de vivre ensemble.',
    rules: [
      { title: 'La devise : Liberté, Égalité, Fraternité', text: '**Liberté** : chacun peut penser, s’exprimer et agir dans le respect de la loi et des autres. **Égalité** : tous les citoyens ont les mêmes droits et les mêmes devoirs devant la loi. **Fraternité** : la solidarité et l’entraide entre tous.', examples: ['La liberté de l’un s’arrête là où commence celle des autres.'] },
      { title: 'Les symboles', text: 'Le **drapeau tricolore** (bleu, blanc, rouge), l’hymne national **La Marseillaise**, **Marianne**, la devise et la fête nationale du **14 juillet**.', examples: ['La devise est inscrite sur les mairies et les écoles.'] },
      { title: 'La laïcité', text: 'La **laïcité** garantit la **liberté de conscience** : chacun est libre de croire ou de ne pas croire. L’État ne reconnaît ni ne favorise aucune religion et **traite tout le monde de la même façon**. Elle protège la liberté de chacun et le vivre-ensemble.', examples: ['La loi de 1905 sépare les Églises et l’État.'] },
      { title: 'La neutralité de l’école publique', text: 'Les **personnels** de l’école publique sont **neutres** : ils ne montrent pas leurs convictions religieuses ou politiques. Pour les élèves des écoles, collèges et lycées publics, la **loi de 2004** interdit les signes et tenues par lesquels ils manifestent **ostensiblement** une appartenance religieuse. L’école est un lieu où l’on apprend ensemble, sans pression.', examples: ['La Charte de la laïcité à l’École est affichée dans les établissements.'] },
      { title: 'Le respect mutuel', text: 'Respecter les autres, c’est accepter que chacun ait des opinions, des croyances et des façons de vivre différentes des siennes, **sans moquerie ni pression**.', examples: [] },
    ],
    pitfalls: [
      'La laïcité n’est pas contre les religions : elle protège la liberté de croire ou de ne pas croire.',
      'L’égalité ne veut pas dire que tout le monde est pareil : chacun est différent, mais tous ont les mêmes droits.',
    ],
    tip: 'Pour retenir l’article 1er : « indivisible, laïque, démocratique et sociale ».',
  },
  generators: bankGenerators({
    notion: 'Valeurs de la République',
    hint: 'Pense à la devise (Liberté, Égalité, Fraternité) et à la laïcité, qui protège la liberté de chacun.',
    qcm: [
      { q: 'Quelle est la devise de la République française ?', a: 'Liberté, Égalité, Fraternité', d: ['Travail, Famille, Patrie', 'Paix, Justice, Progrès', 'Unité, Force, Honneur'], e: 'Cette devise est inscrite dans la Constitution et sur les bâtiments publics.' },
      { q: 'Que garantit la laïcité ?', a: 'la liberté de croire ou de ne pas croire', d: ['l’interdiction de toutes les religions', 'une religion officielle pour tous', 'l’obligation de croire'], e: 'La laïcité protège la liberté de conscience de chacun.' },
      { q: 'Quel est l’hymne national de la France ?', a: 'La Marseillaise', d: ['Le Chant des partisans', 'L’Hymne à la joie', 'La Vie en rose'], e: 'Composée en 1792, La Marseillaise est l’hymne national ; la Constitution de 1958 le précise.' },
      { q: 'Quelle est la date de la fête nationale ?', a: 'le 14 juillet', d: ['le 1er mai', 'le 11 novembre', 'le 8 mai'], e: 'Le 14 juillet rappelle la prise de la Bastille (1789) et la fête de la Fédération (1790).' },
      { q: 'Qui doit rester neutre et ne pas montrer ses convictions religieuses ou politiques à l’école publique ?', a: 'les personnels de l’école (professeurs, surveillants…)', d: ['personne', 'seulement les élèves de 3e', 'seulement les parents'], e: 'Les agents du service public sont tenus à la neutralité.' },
      { q: 'L’égalité signifie que…', a: 'tous ont les mêmes droits et les mêmes devoirs devant la loi', d: ['tout le monde doit se ressembler', 'tout le monde a les mêmes goûts', 'les plus forts ont plus de droits'], e: 'Chacun est différent, mais tous sont égaux en droits.' },
      { q: 'La fraternité, c’est surtout…', a: 'la solidarité et l’entraide entre tous', d: ['ne s’occuper que de sa famille', 'obéir sans discuter', 'gagner seul'], e: 'Elle invite à se soucier des autres.' },
      { q: 'Selon l’article 1er de la Constitution, la République est…', a: 'indivisible, laïque, démocratique et sociale', d: ['religieuse et royale', 'divisée en régions indépendantes', 'réservée aux adultes'], e: 'Ce sont les principes fondamentaux de la République.', l: 2 },
      { q: 'Quelle loi de 1905 organise la séparation des Églises et de l’État ?', a: 'la loi de séparation des Églises et de l’État', d: ['la loi Jules Ferry sur l’école', 'le Code de la route', 'la Déclaration des droits de l’homme'], e: 'Depuis 1905, l’État ne reconnaît ni ne finance aucun culte (sauf exceptions locales).', l: 3 },
      situation({ c: 'En récréation, Hugo dit à Aya que sa façon de fêter une fête religieuse est « bizarre ».', q: 'Quelle réponse respecte les valeurs de la République ?', a: 'chacun est libre de ses croyances : on respecte, même si on ne partage pas', d: ['Hugo a raison de se moquer', 'Aya doit cacher sa famille', 'il faut changer de copains'], e: 'Le respect mutuel accepte les différences de croyances, sans moquerie.' }),
      situation({ c: 'Pendant un débat en classe, Noah n’est pas d’accord avec l’avis de Chloé.', q: 'Comment doit-il réagir ?', a: 'donner son avis calmement, avec des arguments, en la laissant parler', d: ['lui couper la parole en criant', 'se moquer d’elle', 'refuser de l’écouter'], e: 'La liberté d’expression s’exerce dans le respect des autres.' }),
      situation({ c: 'Un élève demande pourquoi sa professeure ne parle jamais de ses opinions politiques en classe.', q: 'Quelle est la bonne explication ?', a: 'les personnels de l’école publique doivent rester neutres', d: ['elle n’a pas d’opinions', 'c’est interdit d’avoir des opinions', 'elle n’a pas le temps'], e: 'La neutralité protège la liberté de conscience des élèves.', l: 2 }),
    ],
    vf: [
      { s: 'La laïcité interdit aux citoyens d’avoir une religion.', v: false, e: 'Elle garantit au contraire la liberté de croire ou de ne pas croire.' },
      { s: 'L’égalité veut dire que tous les citoyens ont les mêmes droits devant la loi.', v: true, e: 'C’est l’égalité en droits, quelle que soit l’origine, la religion ou le sexe.' },
      { s: 'Le 14 juillet est la fête nationale française.', v: true, e: 'Il commémore la prise de la Bastille et la fête de la Fédération.' },
      { s: 'Un professeur de l’école publique peut faire la promotion de sa religion en classe.', v: false, e: 'Les personnels sont tenus à la neutralité.' },
      { s: 'La liberté d’expression permet d’insulter ou d’humilier quelqu’un.', v: false, e: 'Elle a des limites : l’injure, la diffamation et les appels à la haine sont punis par la loi.', l: 2 },
    ],
    cat: [
      { label: 'tous les symboles de la République', members: ['le drapeau tricolore', 'La Marseillaise', 'Marianne', 'la devise', 'le 14 juillet'], others: ['la tour Eiffel', 'la baguette', 'le Tour de France', 'le croissant'], e: 'Les symboles officiels sont inscrits dans la Constitution ou la tradition républicaine ; les autres sont des emblèmes culturels.', n: 'Symboles' },
    ],
  }),
};
