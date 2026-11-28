// Histoire – Thème 1 : la longue histoire de l'humanité et des migrations.
import { bankGenerators } from '../bank.js';

export default {
  id: 'hg-prehistoire',
  subject: 'histoire-geo',
  subjectName: 'Histoire-Géographie',
  domain: 'Histoire',
  title: 'Les débuts de l’humanité',
  emoji: '🦴',
  color: '#b9770e',
  summary: 'Préhistoire : apparition de l’humanité en Afrique, Homo sapiens et peuplement de la Terre, Paléolithique (chasseurs-cueilleurs nomades, feu, art pariétal), révolution néolithique (agriculture, élevage, sédentarisation), invention de l’écriture.',
  lesson: {
    intro: 'L’histoire de l’humanité commence il y a plusieurs millions d’années en **Afrique**. Pendant très longtemps, les humains vivent sans écriture : c’est la **Préhistoire**.',
    rules: [
      { title: 'Le Paléolithique', text: 'Les humains sont **nomades** : ils vivent de la **chasse**, de la **pêche** et de la **cueillette**. Ils maîtrisent le **feu** et réalisent des **peintures** dans les grottes.', examples: ['Grottes Chauvet (−36 000 ans) et Lascaux (−18 000 ans)'] },
      { title: 'Homo sapiens peuple la Terre', text: '**Homo sapiens**, notre espèce, apparaît en **Afrique** il y a environ **300 000 ans**, puis migre peu à peu sur tous les continents.', examples: ['Il atteint l’Australie il y a environ 50 000 ans.'] },
      { title: 'Le Néolithique', text: 'Vers **−10 000 ans**, au **Proche-Orient**, les humains deviennent **agriculteurs** et **éleveurs**. Ils se **sédentarisent** et construisent des **villages**.', examples: ['Culture du blé, élevage des moutons, poterie'] },
      { title: 'La fin de la Préhistoire', text: 'Vers **3300 av. J.-C.**, l’invention de l’**écriture** en Mésopotamie marque le début de l’**Histoire**.', examples: [] },
    ],
    pitfalls: [
      'Les premiers humains n’ont jamais vu de dinosaures : ceux-ci ont disparu il y a 66 millions d’années.',
      'Nomade = se déplace ; sédentaire = vit au même endroit.',
    ],
    tip: 'Paléo = ancien, Néo = nouveau, lithique = pierre : « pierre ancienne » (taillée) et « pierre nouvelle » (polie).',
  },
  generators: bankGenerators({
    notion: 'Préhistoire',
    hint: 'Pense à la différence entre Paléolithique (nomades chasseurs) et Néolithique (agriculteurs sédentaires).',
    qcm: [
      { q: 'Sur quel continent sont apparus les premiers humains ?', a: 'l’Afrique', d: ['l’Europe', 'l’Asie', 'l’Amérique'], e: 'Les plus anciens fossiles humains ont été découverts en Afrique.' },
      { q: 'Comment appelle-t-on la période où les humains deviennent agriculteurs et éleveurs ?', a: 'le Néolithique', d: ['le Paléolithique', 'l’Antiquité', 'le Moyen Âge'], e: 'Le Néolithique commence vers −10 000 ans au Proche-Orient.' },
      { q: 'Au Paléolithique, comment les humains se nourrissent-ils ?', a: 'par la chasse, la pêche et la cueillette', d: ['grâce à l’agriculture', 'grâce à l’élevage', 'en achetant au marché'], e: 'Les humains du Paléolithique sont des chasseurs-cueilleurs.' },
      { q: 'Au Paléolithique, les humains sont surtout…', a: 'nomades', d: ['sédentaires', 'citadins', 'agriculteurs'], e: 'Ils se déplacent pour suivre les animaux et trouver de la nourriture.' },
      { q: 'Quelle grande maîtrise date du Paléolithique ?', a: 'le feu', d: ['l’écriture', 'le fer', 'la monnaie'], e: 'Les humains maîtrisent le feu depuis au moins 400 000 ans : chaleur, lumière, cuisson, protection.' },
      { q: 'Dans quelle région le Néolithique apparaît-il en premier ?', a: 'au Proche-Orient', d: ['en Europe de l’Ouest', 'en Amérique', 'en Australie'], e: 'Les premiers villages d’agriculteurs apparaissent au Proche-Orient, dans le « Croissant fertile ».', l: 2 },
      { q: 'Quelle invention marque la fin de la Préhistoire ?', a: 'l’écriture', d: ['le feu', 'la roue', 'l’agriculture'], e: 'L’écriture, vers 3300 av. J.-C., marque le début de l’Histoire.' },
      { q: 'Les grottes Chauvet et Lascaux sont célèbres pour…', a: 'leurs peintures préhistoriques', d: ['leurs châteaux', 'leurs pyramides', 'leurs temples grecs'], e: 'Elles contiennent des peintures d’animaux réalisées au Paléolithique.' },
      { q: 'Comment s’appelle notre espèce humaine ?', a: 'Homo sapiens', d: ['Homo erectus', 'Néandertal', 'Lucy'], e: 'Nous sommes des Homo sapiens, apparus en Afrique il y a environ 300 000 ans.' },
      { q: 'Il y a environ combien d’années Homo sapiens est-il apparu ?', a: '300 000 ans', d: ['3 000 ans', '30 millions d’années', '2 000 ans'], e: 'Homo sapiens apparaît en Afrique il y a environ 300 000 ans.', l: 2 },
    ],
    vf: [
      { s: 'Au Néolithique, les humains se sédentarisent et construisent des villages.', v: true, e: 'Pour cultiver leurs champs, les agriculteurs restent au même endroit.' },
      { s: 'Les premiers humains ont chassé les dinosaures.', v: false, e: 'Les dinosaures ont disparu il y a 66 millions d’années, bien avant l’apparition des humains.' },
      { s: 'Homo sapiens est parti d’Afrique pour peupler peu à peu tous les continents.', v: true, e: 'Les migrations d’Homo sapiens l’ont mené en Asie, en Europe, en Océanie puis en Amérique.' },
      { s: 'Les humains du Paléolithique cultivaient du blé.', v: false, e: 'L’agriculture n’apparaît qu’au Néolithique, vers −10 000 ans.' },
      { s: 'L’invention de l’écriture marque le début de l’Histoire.', v: true, e: 'Avant l’écriture, c’est la Préhistoire ; après, l’Histoire.' },
    ],
    ordre: [
      { q: 'Remets ces événements dans l’ordre chronologique (du plus ancien au plus récent).', items: ['les premiers humains en Afrique', 'la maîtrise du feu', 'les peintures de la grotte Chauvet', 'les débuts de l’agriculture', 'l’invention de l’écriture'], e: 'Il y a plusieurs millions d’années → au moins −400 000 → −36 000 → −10 000 → −3300.', n: 'Frise chronologique' },
    ],
    cat: [
      { label: 'toutes les caractéristiques du Néolithique', members: ['l’agriculture', 'l’élevage', 'les villages', 'la poterie', 'la sédentarisation'], others: ['le nomadisme', 'la chasse aux mammouths', 'l’écriture sur papier', 'les châteaux forts'], e: 'Au Néolithique, les humains cultivent, élèvent des animaux et vivent dans des villages.', n: 'Néolithique' },
    ],
  }),
};
