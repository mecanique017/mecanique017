// Histoire – Thème 2 : récits fondateurs, croyances et citoyenneté dans la Méditerranée antique.
import { bankGenerators } from '../bank.js';

export default {
  id: 'hg-antiquite',
  subject: 'histoire-geo',
  subjectName: 'Histoire-Géographie',
  domain: 'Histoire',
  title: 'Grecs, Romains et Hébreux',
  emoji: '🏛️',
  color: '#2980b9',
  summary: 'Méditerranée antique au Ier millénaire av. J.-C. : cités grecques, démocratie athénienne et citoyenneté, dieux et récits (Homère, Iliade, Odyssée), Olympie ; Rome de la légende (Romulus et Rémus) à la République ; les Hébreux et le monothéisme (Bible hébraïque).',
  lesson: {
    intro: 'Autour de la **Méditerranée**, des peuples racontent leurs origines dans des **récits fondateurs** et inventent de nouvelles façons de vivre ensemble.',
    rules: [
      { title: 'Le monde des cités grecques', text: 'Les Grecs vivent dans des **cités** indépendantes (Athènes, Sparte…). Ils partagent une **langue**, des **dieux** (Zeus, Athéna…) et des **jeux** à **Olympie**. Ils sont **polythéistes**.', examples: ['Homère raconte la guerre de Troie (l’Iliade) et le retour d’Ulysse (l’Odyssée).'] },
      { title: 'La démocratie athénienne', text: 'Au **Ve siècle av. J.-C.**, à Athènes, les **citoyens** votent les lois à l’assemblée. Mais seuls les **hommes libres nés de parents athéniens** sont citoyens.', examples: ['Femmes, esclaves et étrangers (métèques) ne votent pas.'] },
      { title: 'Rome, de la légende à l’histoire', text: 'Selon la légende, **Romulus** fonde Rome en **753 av. J.-C.** Rome est d’abord une **monarchie**, puis une **République** (509 av. J.-C.).', examples: ['Romulus et Rémus auraient été allaités par une louve.'] },
      { title: 'Les Hébreux et le monothéisme', text: 'Les Hébreux croient en un **dieu unique** : c’est le **monothéisme**. Leur histoire est racontée dans la **Bible hébraïque**.', examples: [] },
    ],
    pitfalls: [
      'Les cités grecques ne forment pas un pays uni : elles sont indépendantes et parfois en guerre.',
      'Un récit fondateur (mythe, légende) n’est pas forcément un fait historique prouvé.',
      'Polythéiste = plusieurs dieux ; monothéiste = un seul dieu.',
    ],
    tip: 'Démocratie vient du grec « dêmos » (le peuple) et « kratos » (le pouvoir) : le pouvoir au peuple.',
  },
  generators: bankGenerators({
    notion: 'Méditerranée antique',
    hint: 'Pense aux trois peuples : les Grecs (cités, dieux, démocratie), les Romains (légende de Romulus), les Hébreux (dieu unique).',
    qcm: [
      { q: 'Comment appelle-t-on une ville grecque indépendante avec son territoire ?', a: 'une cité', d: ['un empire', 'une province', 'un département'], e: 'Une cité (polis) est une ville et ses campagnes, avec ses propres lois.' },
      { q: 'Dans quelle cité la démocratie est-elle née ?', a: 'Athènes', d: ['Sparte', 'Rome', 'Troie'], e: 'La démocratie se met en place à Athènes, surtout au Ve siècle av. J.-C.' },
      { q: 'Qui peut être citoyen à Athènes ?', a: 'les hommes libres nés de parents athéniens', d: ['tous les habitants', 'les femmes et les esclaves', 'les étrangers riches'], e: 'Les femmes, les esclaves et les étrangers sont exclus de la citoyenneté.', l: 2 },
      { q: 'Quel est le roi des dieux grecs ?', a: 'Zeus', d: ['Poséidon', 'Apollon', 'Hadès'], e: 'Zeus règne sur les dieux depuis le mont Olympe.' },
      { q: 'À qui attribue-t-on l’Iliade et l’Odyssée ?', a: 'Homère', d: ['Jules César', 'Ulysse', 'Romulus'], e: 'Homère est le poète à qui l’on attribue ces deux grands récits.' },
      { q: 'Quel héros met dix ans à rentrer chez lui après la guerre de Troie ?', a: 'Ulysse', d: ['Achille', 'Hercule', 'Romulus'], e: 'L’Odyssée raconte le long voyage de retour d’Ulysse vers Ithaque.' },
      { q: 'Où les Grecs organisent-ils des jeux en l’honneur de Zeus ?', a: 'à Olympie', d: ['à Rome', 'à Sparte', 'à Babylone'], e: 'Les jeux Olympiques ont lieu à Olympie tous les quatre ans.' },
      { q: 'Selon la légende, qui fonde Rome en 753 av. J.-C. ?', a: 'Romulus', d: ['Jules César', 'Ulysse', 'Auguste'], e: 'La légende raconte que Romulus fonde Rome après avoir tué son frère Rémus.' },
      { q: 'Selon la légende, quel animal a nourri Romulus et Rémus ?', a: 'une louve', d: ['une chèvre', 'une vache', 'une ourse'], e: 'Une louve aurait allaité les jumeaux abandonnés près du Tibre.' },
      { q: 'Quelle est la grande particularité de la religion des Hébreux ?', a: 'ils croient en un dieu unique', d: ['ils croient en de nombreux dieux', 'ils adorent l’empereur', 'ils n’ont pas de livre sacré'], e: 'C’est le monothéisme, raconté dans la Bible hébraïque.' },
      { q: 'Les Grecs croient en de nombreux dieux : ils sont…', a: 'polythéistes', d: ['monothéistes', 'chrétiens', 'athées'], e: 'Poly = plusieurs, théos = dieu.' },
      { q: 'Comment s’appelle le régime de Rome après la monarchie, à partir de 509 av. J.-C. ?', a: 'la République', d: ['l’Empire', 'la démocratie athénienne', 'le royaume'], e: 'Après avoir chassé son dernier roi, Rome devient une République.', l: 3 },
    ],
    vf: [
      { s: 'Les cités grecques formaient un seul pays avec une capitale.', v: false, e: 'Les cités grecques étaient indépendantes, même si elles partageaient une langue et des dieux.' },
      { s: 'Les femmes votaient à l’assemblée d’Athènes.', v: false, e: 'Seuls les hommes citoyens votaient à l’assemblée.' },
      { s: 'Les Grecs partageaient la même langue et les mêmes dieux.', v: true, e: 'Langue, dieux, récits et jeux unissaient le monde grec.' },
      { s: 'La fondation de Rome par Romulus est une légende.', v: true, e: 'C’est un récit fondateur ; les archéologues montrent des villages sur les collines de Rome à cette époque.' },
      { s: 'Rome a d’abord été une monarchie, puis une république.', v: true, e: 'Rome a eu des rois, puis est devenue une République en 509 av. J.-C.', l: 2 },
    ],
    ordre: [
      { q: 'Remets ces événements dans l’ordre chronologique.', items: ['fondation légendaire de Rome (753 av. J.-C.)', 'naissance de la République romaine (509 av. J.-C.)', 'démocratie à Athènes (Ve siècle av. J.-C.)'], e: '753 av. J.-C. → 509 av. J.-C. → Ve siècle av. J.-C. (années 400). Avant J.-C., plus le nombre est grand, plus c’est ancien !', n: 'Frise chronologique', l: 2 },
      { q: 'Remets dans l’ordre ces épisodes du voyage d’Ulysse.', items: ['la guerre de Troie et le cheval de bois', 'Ulysse affronte le cyclope Polyphème', 'Ulysse revient enfin à Ithaque'], e: 'Après la victoire grâce au cheval de Troie, Ulysse affronte de nombreuses épreuves avant de rentrer chez lui.', n: 'Récits fondateurs' },
    ],
    cat: [
      { label: 'tous les dieux grecs', members: ['Zeus', 'Athéna', 'Poséidon', 'Apollon', 'Héra', 'Hadès'], others: ['Ulysse', 'Romulus', 'Homère', 'Achille', 'Périclès'], e: 'Les dieux grecs vivent sur l’Olympe ; Ulysse et Achille sont des héros, Homère un poète.', n: 'Dieux et héros' },
    ],
  }),
};
