// Culture générale – Sports et Jeux olympiques.
import { bankGenerators } from '../bank.js';

export default {
  id: 'cg-sport', subject: 'culture', subjectName: 'Culture générale', domain: 'Sport', grade: '6e',
  title: 'Sports et Jeux olympiques', emoji: '🏅', color: '#27ae60',
  summary: 'Histoire des Jeux olympiques, règles de base des grands sports collectifs et compétitions célèbres.',
  lesson: {
    intro: 'Le sport rassemble le monde entier. Les **Jeux olympiques** sont nés en **Grèce antique** et ont été **rénovés** à l’époque moderne.',
    rules: [
      { title: 'Les Jeux olympiques', text: 'Les premiers Jeux antiques ont lieu à **Olympie** (Grèce) en 776 av. J.-C. Le Français **Pierre de Coubertin** les relance : premiers Jeux modernes à **Athènes en 1896**. Ils ont lieu tous les **4 ans**. Les **5 anneaux** représentent l’union des continents. **Paris** a accueilli les Jeux en **1900, 1924 et 2024**.', examples: ['Devise olympique : « Plus vite, plus haut, plus fort – ensemble ».'] },
      { title: 'Les sports collectifs', text: 'Une équipe de **football** compte **11 joueurs** sur le terrain, une équipe de **rugby à XV** 15, de **basket** 5, de **handball** 7, de **volley** 6.', examples: ['Au tennis, les quatre tournois du Grand Chelem sont l’Open d’Australie, Roland-Garros, Wimbledon et l’US Open.'] },
      { title: 'De grandes compétitions', text: 'Le **Tour de France** cycliste existe depuis **1903**. La **Coupe du monde de football** a lieu tous les 4 ans ; la France l’a gagnée en **1998** et **2018**. **Roland-Garros** se joue sur **terre battue**, à Paris.', examples: ['Le marathon mesure 42,195 km.'] },
    ],
    pitfalls: [
      'Les Jeux d’été et d’hiver alternent : il y a donc des Jeux tous les 2 ans, mais chaque édition revient tous les 4 ans.',
      'Le rugby à XV se joue à 15, le rugby à XIII à 13.',
    ],
    tip: 'Retiens le nombre de joueurs en pensant aux positions sur le terrain.',
  },
  generators: bankGenerators({
    notion: 'Culture sportive',
    hint: 'Pense aux règles de base et aux grandes dates du sport.',
    qcm: [
      { q: 'Combien de joueurs compte une équipe de football sur le terrain ?', a: '11', d: ['9', '10', '15'], e: 'Dix joueurs de champ et un gardien de but.' },
      { q: 'Combien de joueurs compte une équipe de basket sur le terrain ?', a: '5', d: ['6', '7', '11'], e: 'Cinq joueurs par équipe sur le terrain.' },
      { q: 'Combien de joueurs compte une équipe de handball sur le terrain ?', a: '7', d: ['5', '6', '11'], e: 'Six joueurs de champ et un gardien.', l: 2 },
      { q: 'Combien de joueurs compte une équipe de rugby à XV sur le terrain ?', a: '15', d: ['11', '13', '12'], e: 'D’où son nom : rugby à XV.' },
      { q: 'Dans quel pays sont nés les Jeux olympiques ?', a: 'en Grèce', d: ['en Italie', 'en France', 'en Égypte'], e: 'À Olympie, dans la Grèce antique.' },
      { q: 'Qui a relancé les Jeux olympiques modernes ?', a: 'Pierre de Coubertin', d: ['Jules Ferry', 'Napoléon', 'Victor Hugo'], e: 'Ce Français a fondé le Comité international olympique en 1894.' },
      { q: 'Où ont eu lieu les premiers Jeux olympiques modernes en 1896 ?', a: 'à Athènes', d: ['à Paris', 'à Londres', 'à Rome'], e: 'Ils rendaient hommage aux Jeux de la Grèce antique.', l: 2 },
      { q: 'Tous les combien d’années ont lieu les Jeux olympiques d’été ?', a: 'tous les 4 ans', d: ['tous les ans', 'tous les 2 ans', 'tous les 5 ans'], e: 'Cette période de 4 ans s’appelle une olympiade.' },
      { q: 'Que représentent les 5 anneaux olympiques ?', a: 'l’union des continents', d: ['les 5 sports d’origine', 'les 5 premiers pays organisateurs', 'les 5 médailles'], e: 'Les anneaux entrelacés symbolisent les continents unis par l’olympisme.' },
      { q: 'Sur quelle surface se joue le tournoi de Roland-Garros ?', a: 'la terre battue', d: ['le gazon', 'le dur', 'le parquet'], e: 'Wimbledon se joue sur gazon.', l: 2 },
      { q: 'Quelle distance mesure un marathon ?', a: '42,195 km', d: ['10 km', '21,1 km', '50 km'], e: '21,1 km correspond au semi-marathon.', l: 2 },
      { q: 'En quelle année la France a-t-elle remporté sa première Coupe du monde de football ?', a: '1998', d: ['1984', '2006', '2018'], e: 'La France l’a gagnée en 1998 puis en 2018.', l: 2 },
      { q: 'Quelle ville a accueilli les Jeux olympiques d’été en 2024 ?', a: 'Paris', d: ['Los Angeles', 'Tokyo', 'Londres'], e: 'Paris a accueilli les Jeux pour la troisième fois (1900, 1924, 2024).' },
      { q: 'Depuis quand existe le Tour de France cycliste ?', a: '1903', d: ['1896', '1924', '1950'], e: 'La première édition a eu lieu en 1903.', l: 3 },
    ],
    vf: [
      { s: 'Le volley-ball se joue à 6 joueurs par équipe sur le terrain.', v: true, e: 'Six joueurs de chaque côté du filet.' },
      { s: 'Wimbledon se joue sur terre battue.', v: false, e: 'Wimbledon se joue sur gazon ; Roland-Garros sur terre battue.' },
      { s: 'Paris a accueilli les Jeux olympiques trois fois.', v: true, e: 'En 1900, 1924 et 2024.' },
      { s: 'Les Jeux olympiques sont nés au Moyen Âge.', v: false, e: 'Ils sont nés dans l’Antiquité, en Grèce (776 av. J.-C.).' },
      { s: 'Au football, le gardien de but fait partie des 11 joueurs.', v: true, e: 'Dix joueurs de champ + un gardien = 11.' },
    ],
    ordre: [
      { q: 'Classe ces sports du plus petit au plus grand nombre de joueurs par équipe sur le terrain.', items: ['basket (5)', 'volley (6)', 'handball (7)', 'football (11)', 'rugby à XV (15)'], e: '5 < 6 < 7 < 11 < 15.', n: 'Sports collectifs' },
    ],
    cat: [
      { label: 'les sports COLLECTIFS', members: ['football', 'basket', 'handball', 'rugby', 'volley'], others: ['tennis en simple', 'judo', 'natation', 'escrime', 'saut en hauteur'], e: 'Un sport collectif oppose deux équipes de plusieurs joueurs.', n: 'Sports' },
    ],
  }),
};
