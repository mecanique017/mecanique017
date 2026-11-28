// Géographie – Habiter le monde : métropoles, espaces de faible densité, littoraux, répartition de la population.
import { bankGenerators } from '../bank.js';

export default {
  id: 'hg-habiter',
  subject: 'histoire-geo',
  subjectName: 'Histoire-Géographie',
  domain: 'Géographie',
  title: 'Habiter le monde',
  emoji: '🏙️',
  color: '#16a085',
  summary: 'Habiter une métropole (étalement urbain, agglomération, mobilités), habiter un espace de faible densité, habiter les littoraux (activités, aménagements, risques), le monde habité (répartition de la population, foyers de peuplement, densité).',
  lesson: {
    intro: 'Plus de **8 milliards** d’humains vivent sur Terre, mais ils ne sont pas répartis de façon égale. Le géographe étudie **comment** et **où** les humains **habitent**.',
    rules: [
      { title: 'Le monde habité', text: 'Les grands **foyers de peuplement** sont l’**Asie de l’Est**, l’**Asie du Sud** et l’**Europe**. Les déserts (chauds et froids) et les hautes montagnes sont presque **vides**. Aujourd’hui, **plus de la moitié** des humains vivent en **ville**.', examples: ['Densité = nombre d’habitants ÷ superficie (en habitants par km²)'] },
      { title: 'Habiter une métropole', text: 'Une **métropole** est une très grande ville qui concentre **population**, **richesses** et **pouvoirs**. Elle s’étend sur les campagnes autour : c’est l’**étalement urbain**.', examples: ['Centre-ville, banlieues, périphéries, transports'] },
      { title: 'Habiter un espace de faible densité', text: 'Peu d’habitants par km² : campagnes isolées, montagnes, déserts. Les services (médecin, école, commerces) sont souvent **éloignés**.', examples: [] },
      { title: 'Habiter les littoraux', text: 'Le **littoral** est la zone de contact entre la terre et la mer. Il attire pour le **commerce** (ports), la **pêche** et le **tourisme**, mais il est exposé à des **risques** (tempêtes, montée de la mer).', examples: [] },
    ],
    pitfalls: [
      'Faible densité ne veut pas dire « personne » : il y a des habitants, mais peu nombreux.',
      'La densité se calcule en divisant les habitants par la superficie (et pas l’inverse).',
    ],
    tip: 'Pour décrire un lieu, pose-toi 3 questions : Qui y habite ? Qu’y fait-on ? Quels avantages et quelles difficultés ?',
  },
  generators: bankGenerators({
    notion: 'Habiter',
    hint: 'Pense aux avantages et aux contraintes de chaque espace (métropole, faible densité, littoral).',
    qcm: [
      { q: 'Comment appelle-t-on une très grande ville qui concentre population, richesses et pouvoirs ?', a: 'une métropole', d: ['un village', 'un hameau', 'une campagne'], e: 'Paris, Tokyo ou New York sont des métropoles.', n: 'Métropoles' },
      { q: 'Comment appelle-t-on l’extension d’une ville sur les campagnes qui l’entourent ?', a: 'l’étalement urbain', d: ['la déforestation', 'la désertification', 'le tourisme'], e: 'Les quartiers de maisons et les zones commerciales grignotent les terres agricoles.', n: 'Métropoles' },
      { q: 'Sur quel continent vit la majorité des humains ?', a: 'l’Asie', d: ['l’Europe', 'l’Afrique', 'l’Océanie'], e: 'Environ 6 humains sur 10 vivent en Asie (Chine, Inde…).', n: 'Le monde habité' },
      { q: 'Combien d’habitants compte environ la Terre aujourd’hui ?', a: 'plus de 8 milliards', d: ['8 millions', '800 000', '80 milliards'], e: 'La population mondiale dépasse 8 milliards d’habitants.', n: 'Le monde habité' },
      { q: 'Quels espaces sont très peu peuplés ?', a: 'les déserts et les hautes montagnes', d: ['les littoraux', 'les vallées des grands fleuves', 'les métropoles'], e: 'Le froid, la sécheresse ou l’altitude rendent ces espaces difficiles à habiter.', n: 'Le monde habité' },
      { q: 'Comment appelle-t-on la zone de contact entre la terre et la mer ?', a: 'le littoral', d: ['le relief', 'le plateau', 'la plaine'], e: 'Le littoral est un espace très attractif.', n: 'Littoraux' },
      { q: 'Pourquoi beaucoup d’humains vivent-ils sur les littoraux ?', a: 'pour le commerce, la pêche et le tourisme', d: ['parce qu’il y fait toujours froid', 'parce qu’il n’y a pas d’eau', 'parce que la mer protège des tempêtes'], e: 'Les ports, la pêche et le tourisme attirent les habitants et les activités.', n: 'Littoraux' },
      { q: 'Comment calcule-t-on la densité de population ?', a: 'nombre d’habitants ÷ superficie', d: ['superficie ÷ nombre d’habitants', 'nombre d’habitants × superficie', 'nombre de villes ÷ nombre de pays'], e: 'On obtient un nombre d’habitants par km².', n: 'Le monde habité', l: 2 },
      { q: 'Comment appelle-t-on une ville et ses banlieues qui forment un ensemble continu ?', a: 'une agglomération', d: ['une région', 'une campagne', 'un continent'], e: 'L’agglomération regroupe la ville-centre et ses banlieues.', n: 'Métropoles', l: 2 },
    ],
    vf: [
      { s: 'La population mondiale est répartie de façon égale sur la Terre.', v: false, e: 'Certaines régions sont très peuplées (Asie), d’autres presque vides (déserts).' },
      { s: 'Plus de la moitié des humains vivent aujourd’hui en ville.', v: true, e: 'Depuis 2007 environ, la population urbaine dépasse la population rurale.' },
      { s: 'Un littoral aménagé peut être menacé par la montée du niveau de la mer.', v: true, e: 'Le réchauffement climatique fait monter la mer et augmente le risque de submersion.' },
      { s: 'Dans les espaces de faible densité, l’école ou le médecin sont souvent plus éloignés.', v: true, e: 'Avec peu d’habitants, les services sont moins nombreux et plus éloignés.' },
      { s: 'L’Asie de l’Est, l’Asie du Sud et l’Europe sont les grands foyers de peuplement.', v: true, e: 'Ces trois régions rassemblent une grande partie de l’humanité.', l: 2 },
    ],
    cat: [
      { label: 'toutes les grandes métropoles', members: ['Tokyo', 'New York', 'Shanghai', 'Bombay', 'Paris', 'São Paulo', 'Le Caire'], others: ['le Sahara', 'l’Antarctique', 'la forêt amazonienne', 'la Sibérie', 'l’Himalaya'], e: 'Ces très grandes villes concentrent population et activités.', n: 'Métropoles' },
      { label: 'tous les espaces de faible densité', members: ['le Sahara', 'l’Antarctique', 'la forêt amazonienne', 'la Sibérie', 'l’Himalaya'], others: ['Tokyo', 'New York', 'Shanghai', 'Paris', 'Londres'], e: 'Déserts chauds ou froids, forêts denses et hautes montagnes sont peu peuplés.', n: 'Le monde habité' },
    ],
  }),
};
