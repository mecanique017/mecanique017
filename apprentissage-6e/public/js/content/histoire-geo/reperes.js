// Géographie – Repères : continents, océans, grands repères du monde et de la France.
import { bankGenerators } from '../bank.js';

const EUROPE = ['la France', 'l’Espagne', 'l’Italie', 'l’Allemagne', 'la Pologne', 'la Grèce'];
const AFRIQUE = ['l’Égypte', 'le Maroc', 'le Sénégal', 'le Kenya', 'l’Afrique du Sud', 'le Nigeria'];
const AUTRES = ['le Brésil', 'le Japon', 'le Canada', 'l’Australie', 'l’Inde', 'la Chine', 'le Mexique'];

export default {
  id: 'hg-reperes',
  subject: 'histoire-geo',
  subjectName: 'Histoire-Géographie',
  domain: 'Géographie',
  title: 'Mes repères dans le monde',
  emoji: '🗺️',
  color: '#8e44ad',
  summary: 'Repères géographiques : continents et océans, localiser des pays, équateur et hémisphères, grands repères de la France (fleuves, montagnes, mers).',
  lesson: {
    intro: 'Pour se repérer sur la Terre, il faut connaître les grands ensembles : les **continents**, les **océans** et quelques **lignes imaginaires**.',
    rules: [
      { title: 'Les continents', text: '**Afrique**, **Amérique**, **Antarctique**, **Asie**, **Europe**, **Océanie**.', examples: ['La France métropolitaine est en Europe.'] },
      { title: 'Les océans', text: 'Du plus grand au plus petit : **Pacifique**, **Atlantique**, **Indien**, **Arctique** (et l’océan Austral autour de l’Antarctique).', examples: ['L’Atlantique sépare l’Europe et l’Afrique de l’Amérique.'] },
      { title: 'Les lignes imaginaires', text: 'L’**équateur** partage la Terre en **hémisphère Nord** et **hémisphère Sud**. Le **méridien de Greenwich** sépare l’Est et l’Ouest.', examples: [] },
      { title: 'Repères en France', text: 'Fleuves : **Loire** (le plus long), Seine, Rhône, Garonne. Montagnes : **Alpes** (mont Blanc), Pyrénées, Massif central. Mers : Manche, mer du Nord, océan Atlantique, Méditerranée.', examples: [] },
    ],
    pitfalls: [
      'L’Arctique (pôle Nord) est un océan glacé, alors que l’Antarctique (pôle Sud) est un continent.',
      'L’Amérique est un seul continent, partagé en Amérique du Nord et Amérique du Sud.',
    ],
    tip: 'Entraîne-toi avec un globe ou une carte : pose ton doigt sur chaque continent en le nommant !',
  },
  generators: bankGenerators({
    notion: 'Repères géographiques',
    hint: 'Visualise un planisphère : l’Europe au centre en haut, l’Afrique en dessous, l’Amérique à gauche, l’Asie à droite.',
    qcm: [
      { q: 'Quel est le plus grand océan ?', a: 'l’océan Pacifique', d: ['l’océan Atlantique', 'l’océan Indien', 'l’océan Arctique'], e: 'Le Pacifique couvre à lui seul environ un tiers de la surface de la Terre.', n: 'Océans' },
      { q: 'Quel océan sépare l’Europe de l’Amérique ?', a: 'l’océan Atlantique', d: ['l’océan Pacifique', 'l’océan Indien', 'l’océan Arctique'], e: 'Il faut traverser l’Atlantique pour aller de France aux États-Unis.', n: 'Océans' },
      { q: 'Sur quel continent se trouve le Brésil ?', a: 'l’Amérique', d: ['l’Afrique', 'l’Asie', 'l’Océanie'], e: 'Le Brésil est le plus grand pays d’Amérique du Sud.', n: 'Continents' },
      { q: 'Sur quel continent se trouve l’Égypte ?', a: 'l’Afrique', d: ['l’Asie', 'l’Europe', 'l’Amérique'], e: 'L’Égypte se trouve au nord-est de l’Afrique, traversée par le Nil.', n: 'Continents' },
      { q: 'Sur quel continent se trouve l’Australie ?', a: 'l’Océanie', d: ['l’Asie', 'l’Amérique', 'l’Afrique'], e: 'L’Australie est le plus grand pays d’Océanie.', n: 'Continents' },
      { q: 'Sur quel continent se trouvent la Chine et l’Inde ?', a: 'l’Asie', d: ['l’Europe', 'l’Afrique', 'l’Océanie'], e: 'Ce sont les deux pays les plus peuplés du monde, en Asie.', n: 'Continents' },
      { q: 'Quel continent, recouvert de glace, entoure le pôle Sud ?', a: 'l’Antarctique', d: ['l’Arctique', 'l’Océanie', 'l’Europe'], e: 'L’Antarctique est un continent ; l’Arctique, au pôle Nord, est un océan glacé.', n: 'Continents' },
      { q: 'Quelle ligne imaginaire partage la Terre en hémisphère Nord et hémisphère Sud ?', a: 'l’équateur', d: ['le méridien de Greenwich', 'le cercle polaire', 'la frontière'], e: 'L’équateur fait le tour de la Terre à égale distance des deux pôles.', n: 'Se repérer' },
      { q: 'Quel est le plus long fleuve de France ?', a: 'la Loire', d: ['la Seine', 'le Rhône', 'la Garonne'], e: 'La Loire mesure environ 1 000 km.', n: 'France', l: 2 },
      { q: 'Dans quelle chaîne de montagnes se trouve le mont Blanc ?', a: 'les Alpes', d: ['les Pyrénées', 'le Massif central', 'les Vosges'], e: 'Le mont Blanc, dans les Alpes, est le plus haut sommet d’Europe de l’Ouest.', n: 'France' },
      { q: 'Quelle mer borde le sud-est de la France et la Corse ?', a: 'la mer Méditerranée', d: ['la Manche', 'la mer du Nord', 'la mer Baltique'], e: 'Marseille, Nice et la Corse sont au bord de la Méditerranée.', n: 'France' },
      { q: 'Quelle mer sépare la France de l’Angleterre ?', a: 'la Manche', d: ['la mer Méditerranée', 'la mer Noire', 'la mer Rouge'], e: 'Le tunnel sous la Manche relie la France et l’Angleterre.', n: 'France', l: 2 },
    ],
    vf: [
      { s: 'L’Arctique est un continent.', v: false, e: 'L’Arctique est un océan en grande partie gelé ; le continent glacé est l’Antarctique, au sud.' },
      { s: 'La France métropolitaine se trouve dans l’hémisphère Nord.', v: true, e: 'La France est au nord de l’équateur.' },
      { s: 'L’océan Pacifique est plus petit que l’océan Atlantique.', v: false, e: 'Le Pacifique est le plus grand océan du monde.' },
      { s: 'Le Nil coule en Afrique.', v: true, e: 'Le Nil traverse plusieurs pays d’Afrique, dont l’Égypte.' },
      { s: 'Les Pyrénées séparent la France de l’Espagne.', v: true, e: 'Cette chaîne de montagnes forme la frontière au sud-ouest.', l: 2 },
    ],
    ordre: [
      { q: 'Range ces océans du plus grand au plus petit.', items: ['l’océan Pacifique', 'l’océan Atlantique', 'l’océan Indien', 'l’océan Arctique'], e: 'Pacifique > Atlantique > Indien > Arctique.', sep: ' > ', n: 'Océans' },
    ],
    cat: [
      { label: 'tous les pays d’Europe', members: EUROPE, others: [...AFRIQUE, ...AUTRES], e: 'Ces pays se trouvent sur le continent européen.', n: 'Continents' },
      { label: 'tous les pays d’Afrique', members: AFRIQUE, others: [...EUROPE, ...AUTRES], e: 'Ces pays se trouvent sur le continent africain.', n: 'Continents' },
      { label: 'tous les océans', members: ['l’océan Pacifique', 'l’océan Atlantique', 'l’océan Indien', 'l’océan Arctique'], others: ['la mer Méditerranée', 'la Manche', 'la Loire', 'le Nil', 'la mer Noire'], e: 'Les mers sont plus petites que les océans ; la Loire et le Nil sont des fleuves.', n: 'Océans' },
    ],
  }),
};
