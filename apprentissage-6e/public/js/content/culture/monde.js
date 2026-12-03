// Culture générale – Le monde : continents, océans, pays, capitales, fleuves et records naturels.
import { bankGenerators } from '../bank.js';

export default {
  id: 'cg-monde', subject: 'culture', subjectName: 'Culture générale', domain: 'Géographie du monde', grade: '6e',
  title: 'Le tour du monde', emoji: '🌍', color: '#f39c12',
  summary: 'Continents et océans, grands pays et leurs capitales, fleuves, montagnes et déserts records.',
  lesson: {
    intro: 'La Terre compte **6 continents** habités (Afrique, Amérique, Antarctique, Asie, Europe, Océanie) et **5 océans**. Connaître quelques grands repères aide à comprendre l’actualité et l’histoire.',
    rules: [
      { title: 'Continents et océans', text: 'L’**Asie** est le plus grand continent et le plus peuplé. Le **Pacifique** est le plus vaste océan, devant l’**Atlantique** et l’**océan Indien** ; viennent ensuite l’océan **Austral** et l’océan **Arctique**.', examples: ['L’Antarctique, couvert de glace, n’a pas d’habitants permanents.'] },
      { title: 'Pays et capitales', text: 'La **Russie** est le plus grand pays du monde par la superficie. L’**Inde** et la **Chine** sont les pays les plus peuplés (plus de 1,4 milliard d’habitants chacun).', examples: ['Capitales : Madrid (Espagne), Rome (Italie), Berlin (Allemagne), Tokyo (Japon), Ottawa (Canada), Canberra (Australie).'] },
      { title: 'Records naturels', text: 'Le plus haut sommet est l’**Everest** (8 849 m, Himalaya). Le **Nil** et l’**Amazone** sont les plus longs fleuves ; l’Amazone est de loin le plus puissant. Le **Sahara** est le plus grand désert chaud.', examples: ['Le mont Blanc (4 806 m environ) est le plus haut sommet des Alpes.'] },
    ],
    pitfalls: [
      'La capitale n’est pas toujours la plus grande ville : Ottawa (et non Toronto) au Canada, Canberra (et non Sydney) en Australie.',
      'Le plus grand désert du monde est l’Antarctique (désert froid) ; le Sahara est le plus grand désert chaud.',
    ],
    tip: 'Associe chaque capitale à une image ou à un monument : c’est plus facile à retenir.',
  },
  generators: bankGenerators({
    notion: 'Repères du monde',
    hint: 'Pense à une carte du monde : continents, grands pays, grands fleuves.',
    qcm: [
      { q: 'Quel est le plus grand océan du monde ?', a: 'l’océan Pacifique', d: ['l’océan Atlantique', 'l’océan Indien', 'l’océan Arctique'], e: 'Le Pacifique couvre à lui seul près d’un tiers de la surface de la Terre.' },
      { q: 'Quel est le plus grand continent ?', a: 'l’Asie', d: ['l’Afrique', 'l’Amérique', 'l’Europe'], e: 'L’Asie est le plus grand continent, et aussi le plus peuplé.' },
      { q: 'Quelle est la capitale de l’Espagne ?', a: 'Madrid', d: ['Barcelone', 'Séville', 'Lisbonne'], e: 'Madrid est la capitale de l’Espagne ; Lisbonne est celle du Portugal.' },
      { q: 'Quelle est la capitale du Canada ?', a: 'Ottawa', d: ['Toronto', 'Montréal', 'Vancouver'], e: 'Ottawa est la capitale, même si Toronto est la plus grande ville.', l: 2 },
      { q: 'Quelle est la capitale de l’Australie ?', a: 'Canberra', d: ['Sydney', 'Melbourne', 'Perth'], e: 'Canberra a été construite pour être la capitale.', l: 2 },
      { q: 'Quelle est la capitale du Japon ?', a: 'Tokyo', d: ['Kyoto', 'Osaka', 'Pékin'], e: 'Tokyo est la capitale du Japon ; Pékin est celle de la Chine.' },
      { q: 'Quel est le plus haut sommet du monde ?', a: 'l’Everest', d: ['le mont Blanc', 'le Kilimandjaro', 'l’Aconcagua'], e: 'L’Everest (8 849 m) se trouve dans l’Himalaya, entre le Népal et la Chine.' },
      { q: 'Quel est le plus grand pays du monde par la superficie ?', a: 'la Russie', d: ['le Canada', 'la Chine', 'les États-Unis'], e: 'La Russie s’étend sur deux continents, l’Europe et l’Asie.' },
      { q: 'Dans quel continent se trouve l’Égypte ?', a: 'l’Afrique', d: ['l’Asie', 'l’Europe', 'l’Océanie'], e: 'L’Égypte est au nord-est de l’Afrique, traversée par le Nil.' },
      { q: 'Quel est le plus grand désert chaud du monde ?', a: 'le Sahara', d: ['le désert de Gobi', 'le désert d’Atacama', 'le Kalahari'], e: 'Le Sahara couvre une grande partie du nord de l’Afrique.' },
      { q: 'Quel fleuve traverse la forêt amazonienne ?', a: 'l’Amazone', d: ['le Nil', 'le Mississippi', 'le Danube'], e: 'L’Amazone est le fleuve le plus puissant du monde.' },
      { q: 'Quelle est la capitale de l’Italie ?', a: 'Rome', d: ['Milan', 'Venise', 'Naples'], e: 'Rome est la capitale de l’Italie.' },
      { q: 'Quelle est la capitale de l’Allemagne ?', a: 'Berlin', d: ['Munich', 'Francfort', 'Vienne'], e: 'Berlin est la capitale de l’Allemagne ; Vienne est celle de l’Autriche.' },
      { q: 'Dans quel pays se trouve la Grande Muraille ?', a: 'en Chine', d: ['au Japon', 'en Inde', 'en Mongolie'], e: 'La Grande Muraille a été construite en Chine sur des siècles.' },
      { q: 'Quelle chaîne de montagnes sépare la France et l’Espagne ?', a: 'les Pyrénées', d: ['les Alpes', 'le Jura', 'les Vosges'], e: 'Les Pyrénées forment la frontière entre la France et l’Espagne.', l: 2 },
      { q: 'Quelle est la capitale du Brésil ?', a: 'Brasília', d: ['Rio de Janeiro', 'São Paulo', 'Buenos Aires'], e: 'Brasília est la capitale depuis 1960 ; Buenos Aires est celle de l’Argentine.', l: 3 },
    ],
    vf: [
      { s: 'L’Antarctique n’a pas d’habitants permanents.', v: true, e: 'Seuls des scientifiques y séjournent dans des bases de recherche.' },
      { s: 'Sydney est la capitale de l’Australie.', v: false, e: 'La capitale de l’Australie est Canberra.' },
      { s: 'Le mont Blanc est plus haut que l’Everest.', v: false, e: 'Le mont Blanc mesure environ 4 806 m, l’Everest 8 849 m.' },
      { s: 'La Russie s’étend sur deux continents.', v: true, e: 'Elle est à la fois en Europe et en Asie.' },
      { s: 'Le Pacifique est le plus grand océan.', v: true, e: 'C’est le plus vaste et le plus profond des océans.' },
      { s: 'Le Nil traverse l’Amérique du Sud.', v: false, e: 'Le Nil coule en Afrique ; c’est l’Amazone qui traverse l’Amérique du Sud.' },
    ],
    ordre: [
      { q: 'Classe ces océans du plus grand au plus petit.', items: ['Pacifique', 'Atlantique', 'Indien', 'Arctique'], e: 'Pacifique > Atlantique > Indien > (Austral) > Arctique.', n: 'Océans', l: 2 },
      { q: 'Classe ces sommets du plus haut au moins haut.', items: ['Everest', 'Kilimandjaro', 'mont Blanc', 'Puy de Dôme'], e: 'Everest (8 849 m), Kilimandjaro (5 895 m), mont Blanc (environ 4 806 m), Puy de Dôme (1 465 m).', n: 'Records naturels' },
    ],
    cat: [
      { label: 'les CAPITALES européennes', members: ['Madrid', 'Rome', 'Berlin', 'Lisbonne', 'Bruxelles'], others: ['Tokyo', 'Ottawa', 'Canberra', 'Pékin', 'Brasília'], e: 'Madrid, Rome, Berlin, Lisbonne et Bruxelles sont des capitales d’Europe.', n: 'Capitales' },
    ],
  }),
};
