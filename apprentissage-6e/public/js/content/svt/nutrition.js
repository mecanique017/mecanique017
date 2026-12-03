// SVT 6e – Nutrition et chaînes alimentaires.
import { bankGenerators } from '../bank.js';

export default {
  id: 'svt6-nutrition', subject: 'svt', subjectName: 'SVT', domain: 'Le vivant et son évolution', grade: '6e',
  prerequisites: ['sci-vivant'],
  title: 'Se nourrir : chaînes alimentaires', emoji: '🥕', color: '#27ae60',
  summary: 'Besoins des végétaux et des animaux, producteurs et consommateurs, régimes alimentaires, chaînes et réseaux alimentaires, décomposeurs.',
  lesson: {
    intro: 'Tous les êtres vivants ont besoin de se **nourrir**. Les **végétaux verts** fabriquent leur propre matière ; les **animaux** consomment d’autres êtres vivants.',
    rules: [
      { title: 'Les producteurs', text: 'Les **végétaux chlorophylliens** sont des **producteurs** : avec la **lumière**, l’**eau**, les **sels minéraux** du sol et le **dioxyde de carbone** de l’air, ils produisent leur matière (photosynthèse).', examples: ['Une plante privée de lumière jaunit puis meurt.'] },
      { title: 'Les consommateurs', text: 'Les animaux sont des **consommateurs**. Un **herbivore** mange des végétaux, un **carnivore** d’autres animaux, un **omnivore** les deux.', examples: ['Lapin : herbivore. Renard : carnivore (et parfois omnivore). Sanglier : omnivore.'] },
      { title: 'Chaînes alimentaires', text: 'Une **chaîne alimentaire** commence toujours par un **producteur**. La flèche se lit « **est mangé par** ». Les **décomposeurs** (champignons, bactéries, vers de terre) transforment les restes en **sels minéraux** utiles aux plantes.', examples: ['herbe → lapin → renard.'] },
    ],
    pitfalls: [
      'La flèche va du mangé vers le mangeur : « herbe → lapin » signifie que l’herbe est mangée par le lapin.',
      'Les végétaux ne prennent pas leur « nourriture » dans le sol : ils y prennent l’eau et les sels minéraux.',
    ],
    tip: 'Une chaîne alimentaire commence TOUJOURS par un végétal (ou un autre producteur).',
  },
  generators: bankGenerators({
    notion: 'Chaînes alimentaires',
    hint: 'Qui mange qui ? La flèche signifie « est mangé par ».',
    qcm: [
      { q: 'Par quoi commence toujours une chaîne alimentaire ?', a: 'un producteur (un végétal)', d: ['un carnivore', 'un herbivore', 'un décomposeur'], e: 'Les végétaux produisent la matière dont dépendent tous les autres.' },
      { q: 'Dans « herbe → lapin → renard », que signifie la flèche ?', a: '« est mangé par »', d: ['« mange »', '« vit avec »', '« est plus grand que »'], e: 'L’herbe est mangée par le lapin, qui est mangé par le renard.' },
      { q: 'Un animal qui mange uniquement des végétaux est…', a: 'herbivore', d: ['carnivore', 'omnivore', 'producteur'], e: 'Exemple : le lapin, la vache.' },
      { q: 'Un animal qui mange des végétaux et des animaux est…', a: 'omnivore', d: ['herbivore', 'carnivore', 'décomposeur'], e: 'Exemple : le sanglier, l’être humain.' },
      { q: 'De quoi une plante verte a-t-elle besoin pour produire sa matière ?', a: 'de lumière, d’eau, de sels minéraux et de dioxyde de carbone', d: ['de viande et d’eau', 'seulement de terre', 'seulement d’eau'], e: 'Ce sont les besoins des producteurs (photosynthèse).' },
      { q: 'Quel est le rôle des décomposeurs ?', a: 'transformer les restes en sels minéraux', d: ['manger les carnivores', 'produire de la lumière', 'polluer le sol'], e: 'Champignons, bactéries et vers de terre recyclent la matière.', l: 2 },
      { q: 'Lequel de ces êtres vivants est un décomposeur ?', a: 'un champignon', d: ['un lapin', 'un chêne', 'un aigle'], e: 'Les champignons décomposent la matière morte.', l: 2 },
      { q: 'Dans « algues → petits poissons → thon → requin », qui est le producteur ?', a: 'les algues', d: ['le requin', 'le thon', 'les petits poissons'], e: 'Les algues font la photosynthèse.' },
      { q: 'Comment appelle-t-on l’ensemble des chaînes alimentaires d’un milieu, reliées entre elles ?', a: 'un réseau alimentaire', d: ['une chaîne de montagnes', 'un écosystème vide', 'une famille'], e: 'Un même animal peut appartenir à plusieurs chaînes.', l: 2 },
    ],
    vf: [
      { s: 'Les animaux peuvent fabriquer leur matière à partir de la lumière.', v: false, e: 'Seuls les végétaux chlorophylliens le peuvent ; les animaux doivent se nourrir d’autres êtres vivants.' },
      { s: 'Le ver de terre participe à la décomposition des feuilles mortes.', v: true, e: 'C’est un décomposeur important du sol.' },
      { s: 'Une chaîne alimentaire peut commencer par un carnivore.', v: false, e: 'Elle commence toujours par un producteur.' },
      { s: 'Les végétaux prélèvent de l’eau et des sels minéraux dans le sol.', v: true, e: 'Par leurs racines.' },
    ],
    ordre: [
      { q: 'Remets cette chaîne alimentaire dans l’ordre.', items: ['herbe', 'sauterelle', 'grenouille', 'héron'], e: 'L’herbe est mangée par la sauterelle, mangée par la grenouille, mangée par le héron.', n: 'Chaînes alimentaires' },
      { q: 'Remets cette chaîne alimentaire marine dans l’ordre.', items: ['algues', 'petits poissons', 'thon', 'requin'], e: 'Les algues sont les producteurs.', n: 'Chaînes alimentaires' },
    ],
    cat: [
      { label: 'les animaux HERBIVORES', members: ['lapin', 'vache', 'chevreuil', 'escargot', 'sauterelle'], others: ['renard', 'loup', 'aigle', 'requin', 'lion'], e: 'Les herbivores se nourrissent de végétaux.', n: 'Régimes alimentaires' },
    ],
  }),
};
