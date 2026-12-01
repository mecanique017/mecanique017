// 2nde – SVT : biodiversité, résultat et étape de l'évolution.
import { bankGenerators } from '../../bank.js';

export default {
  id: 'svt-biodiversite', subject: 'svt', subjectName: 'SVT', grade: '2nde', track: 'tronc-commun', prerequisites: ['svt-cellule'],
  domain: 'Le vivant et son évolution', title: 'Biodiversité et évolution', emoji: '🦋', color: '#16a085',
  summary: 'Les trois niveaux de biodiversité, mutations et diversité des allèles, sélection naturelle et dérive génétique, notion d’espèce, crises biologiques et impact des activités humaines.',
  lesson: {
    intro: 'La **biodiversité** change au cours du temps : elle est à la fois le **résultat** et une **étape** de l’évolution.',
    rules: [
      { title: 'Trois niveaux de biodiversité', text: 'La diversité des **écosystèmes**, la diversité des **espèces** et la diversité **génétique** (des individus d’une même espèce).', examples: ['Dans une même espèce d’escargots, les coquilles n’ont pas toutes la même couleur.'] },
      { title: 'D’où vient la diversité génétique ?', text: 'Les **mutations** de l’ADN, aléatoires, créent de nouveaux **allèles** (versions d’un gène).', examples: [] },
      { title: 'Sélection naturelle et dérive génétique', text: 'La **sélection naturelle** : les individus porteurs de caractères favorables dans un milieu donné survivent et se reproduisent davantage. La **dérive génétique** : la fréquence des allèles varie **au hasard**, surtout dans les petites populations.', examples: ['Phalène du bouleau : les formes sombres ont été favorisées dans les forêts noircies par la pollution.'] },
      { title: 'Espèce et activités humaines', text: 'Une **espèce** regroupe des individus qui peuvent se reproduire entre eux et avoir une descendance **fertile**. L’histoire de la vie a connu **cinq grandes crises** biologiques ; les activités humaines (destruction des habitats, pollutions, surexploitation, espèces invasives, changement climatique) menacent aujourd’hui la biodiversité.', examples: [] },
    ],
    pitfalls: ['La sélection naturelle ne « crée » pas les mutations : elle trie celles qui existent.', 'Les mutations ne surviennent pas « pour » s’adapter : elles sont aléatoires.', 'Le mulet (âne × jument) est stérile : âne et cheval sont deux espèces différentes.'],
    tip: 'Mutation = source de nouveauté ; sélection et dérive = tri de cette nouveauté.',
  },
  generators: bankGenerators({
    notion: 'Biodiversité et évolution',
    qcm: [
      { q: 'Quels sont les trois niveaux de la biodiversité ?', a: 'écosystèmes, espèces, gènes', d: ['animaux, végétaux, bactéries', 'cellules, organes, organismes', 'terre, eau, air'], e: 'On parle de diversité écologique, spécifique et génétique.' },
      { q: 'Qu’est-ce qui crée de nouveaux allèles ?', a: 'les mutations', d: ['la sélection naturelle', 'la photosynthèse', 'la dérive des continents'], e: 'Les mutations de l’ADN sont la source de la diversité génétique.' },
      { q: 'Comment appelle-t-on la variation aléatoire de la fréquence des allèles dans une petite population ?', a: 'la dérive génétique', d: ['la sélection naturelle', 'la mutation', 'la reproduction'], e: 'Elle est due au hasard de la reproduction.' },
      { q: 'Deux individus appartiennent à la même espèce s’ils…', a: 'peuvent avoir ensemble une descendance fertile', d: ['se ressemblent', 'vivent au même endroit', 'mangent la même chose'], e: 'C’est le critère d’interfécondité.' },
      { q: 'Combien de grandes crises biologiques (extinctions massives) a connu l’histoire de la vie ?', a: 'cinq', d: ['une', 'deux', 'dix'], e: 'La plus récente, il y a 66 millions d’années, a vu disparaître les dinosaures non aviens.', l: 2 },
      { q: 'Lequel de ces facteurs menace la biodiversité ?', a: 'la destruction des habitats', d: ['la photosynthèse', 'la reproduction', 'la respiration'], e: 'Destruction des habitats, pollutions, surexploitation, espèces invasives et changement climatique menacent la biodiversité.' },
    ],
    vf: [
      { s: 'Les mutations apparaissent pour permettre à l’espèce de s’adapter.', v: false, e: 'Les mutations sont aléatoires ; la sélection naturelle trie ensuite.' },
      { s: 'La dérive génétique a plus d’effet dans les petites populations.', v: true, e: 'Le hasard pèse davantage quand l’effectif est faible.' },
      { s: 'Le mulet, issu d’un âne et d’une jument, est généralement stérile.', v: true, e: 'L’âne et le cheval sont deux espèces distinctes.' },
      { s: 'La biodiversité actuelle est identique à celle du passé.', v: false, e: 'Elle évolue : des espèces apparaissent, d’autres disparaissent.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre les étapes de la sélection naturelle.', items: ['une mutation crée un nouvel allèle', 'il donne un avantage dans le milieu', 'ses porteurs survivent et se reproduisent davantage', 'l’allèle devient plus fréquent dans la population'], e: 'Variation, avantage, reproduction différentielle, augmentation de fréquence.', n: 'Sélection naturelle' },
    ],
  }),
};
