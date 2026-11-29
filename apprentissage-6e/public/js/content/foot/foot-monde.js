// ⚽ Histoire-géo : le football dans le monde (continents, histoire du foot, jeux antiques).
import { bankGenerators } from '../bank.js';

const PAYS = {
  Europe: ['la France', 'l’Espagne', 'l’Italie', 'l’Allemagne', 'le Portugal', 'l’Angleterre'],
  Afrique: ['le Sénégal', 'le Maroc', 'le Cameroun', 'la Côte d’Ivoire', 'l’Égypte', 'le Nigeria'],
  Amérique: ['le Brésil', 'l’Argentine', 'l’Uruguay', 'le Mexique', 'les États-Unis', 'la Colombie'],
  Asie: ['le Japon', 'la Corée du Sud', 'l’Arabie saoudite', 'l’Iran', 'le Qatar'],
};
const others = (k) => Object.entries(PAYS).filter(([c]) => c !== k).flatMap(([, l]) => l);

export default {
  id: 'foot-monde',
  subject: 'foot',
  subjectName: 'Histoire-Géographie',
  domain: 'Le foot dans le monde',
  title: 'Le foot autour du monde',
  emoji: '🌍',
  color: '#2e7d32',
  summary: 'Géographie et histoire avec le football : continents des grandes nations du foot, naissance du football moderne en Angleterre (1863), première Coupe du monde (1930, Uruguay), jeux de l’Antiquité à Olympie, repères (océans, hémisphères).',
  lesson: {
    intro: 'Le football est le sport le plus pratiqué du monde : on y joue sur **tous les continents**. Il a aussi une **histoire** !',
    rules: [
      { title: 'Le foot sur tous les continents', text: 'Grandes nations du foot en **Europe** (France, Espagne…), en **Amérique** (Brésil, Argentine…), en **Afrique** (Sénégal, Maroc…), en **Asie** (Japon, Corée du Sud…).', examples: [] },
      { title: 'Une histoire récente', text: 'Les règles du football moderne sont écrites en **Angleterre** en **1863**. La première **Coupe du monde** a lieu en **1930** en **Uruguay**.', examples: ['La France a été championne du monde en 1998 et en 2018.'] },
      { title: 'Le sport dans l’Antiquité', text: 'Les Grecs organisaient déjà des jeux à **Olympie**, en l’honneur de **Zeus**, dès le VIIIe siècle av. J.-C.', examples: [] },
    ],
    pitfalls: [
      'Le Brésil est en Amérique (du Sud), le Maroc en Afrique, le Japon en Asie.',
      'La Coupe du monde a lieu tous les 4 ans, comme les jeux Olympiques.',
    ],
    tip: 'Pendant une compétition, place chaque équipe sur un planisphère : tu vas devenir imbattable en géographie !',
  },
  generators: bankGenerators({
    notion: 'Le foot dans le monde',
    hint: 'Visualise un planisphère : l’Europe au centre, l’Amérique à gauche, l’Asie à droite, l’Afrique en dessous de l’Europe.',
    qcm: [
      { q: 'Sur quel continent se trouve le Brésil ?', a: 'l’Amérique', d: ['l’Afrique', 'l’Europe', 'l’Asie'], e: 'Le Brésil est en Amérique du Sud.' },
      { q: 'Sur quel continent se trouve le Sénégal ?', a: 'l’Afrique', d: ['l’Asie', 'l’Amérique', 'l’Europe'], e: 'Le Sénégal est en Afrique de l’Ouest, au bord de l’océan Atlantique.' },
      { q: 'Sur quel continent se trouve le Japon ?', a: 'l’Asie', d: ['l’Océanie', 'l’Europe', 'l’Amérique'], e: 'Le Japon est un pays d’Asie de l’Est, formé d’îles.' },
      { q: 'Dans quel pays les règles du football moderne ont-elles été écrites en 1863 ?', a: 'en Angleterre', d: ['au Brésil', 'en France', 'en Italie'], e: 'Le football moderne est né en Angleterre au XIXe siècle.' },
      { q: 'Dans quel pays s’est déroulée la première Coupe du monde, en 1930 ?', a: 'en Uruguay', d: ['en France', 'en Angleterre', 'au Brésil'], e: 'La première Coupe du monde a eu lieu en Uruguay, en Amérique du Sud, en 1930.' },
      { q: 'En quelles années la France a-t-elle été championne du monde ?', a: 'en 1998 et en 2018', d: ['en 1930 et en 1950', 'en 2002 et en 2010', 'jamais'], e: 'Les Bleus ont gagné la Coupe du monde en 1998 et en 2018.' },
      { q: 'Tous les combien d’années la Coupe du monde a-t-elle lieu ?', a: 'tous les 4 ans', d: ['tous les ans', 'tous les 2 ans', 'tous les 10 ans'], e: 'Comme les jeux Olympiques, la Coupe du monde a lieu tous les 4 ans.' },
      { q: 'Où les Grecs de l’Antiquité organisaient-ils des jeux en l’honneur de Zeus ?', a: 'à Olympie', d: ['à Rome', 'à Londres', 'à Paris'], e: 'Les jeux Olympiques antiques avaient lieu à Olympie.' },
      { q: 'Quel océan faut-il traverser pour aller de France au Brésil ?', a: 'l’océan Atlantique', d: ['l’océan Pacifique', 'l’océan Indien', 'l’océan Arctique'], e: 'L’Atlantique sépare l’Europe et l’Afrique de l’Amérique.', l: 2 },
    ],
    vf: [
      { s: 'Le Maroc est un pays d’Afrique.', v: true, e: 'Le Maroc est situé au nord-ouest de l’Afrique.' },
      { s: 'L’Argentine se trouve en Europe.', v: false, e: 'L’Argentine est en Amérique du Sud.' },
      { s: 'Le football est né dans l’Antiquité, chez les Romains.', v: false, e: 'Des jeux de balle existaient depuis longtemps, mais le football moderne est né en Angleterre au XIXe siècle.' },
      { s: 'Le Brésil est situé dans l’hémisphère Sud.', v: true, e: 'L’essentiel du Brésil se trouve au sud de l’équateur.', l: 2 },
      { s: 'La première Coupe du monde a été organisée en 1930.', v: true, e: 'La première Coupe du monde date de 1930, en Uruguay.' },
    ],
    ordre: [
      { q: 'Remets ces événements dans l’ordre chronologique.', items: ['les jeux antiques à Olympie', 'les règles du football moderne (1863)', 'la première Coupe du monde (1930)', 'la France championne du monde (1998)'], e: 'Antiquité → 1863 → 1930 → 1998.' },
    ],
    cat: [
      { label: 'tous les pays d’Afrique', members: PAYS.Afrique, others: others('Afrique'), e: 'Ces pays sont en Afrique.' },
      { label: 'tous les pays d’Amérique', members: PAYS.Amérique, others: others('Amérique'), e: 'Ces pays sont en Amérique (du Nord ou du Sud).' },
      { label: 'tous les pays d’Europe', members: PAYS.Europe, others: others('Europe'), e: 'Ces pays sont en Europe.' },
    ],
  }),
};
