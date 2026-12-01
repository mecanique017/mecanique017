// 1re – Histoire : la Première Guerre mondiale (1914-1918).
import { bankGenerators } from '../../bank.js';
import { dateGenerators } from '../outils.js';

const DATES = [
  { y: 1914, e: 'l’attentat de Sarajevo et le début de la guerre' },
  { y: 1915, e: 'le génocide des Arméniens' },
  { y: 1916, e: 'la bataille de Verdun' },
  { y: 1917, e: 'l’entrée en guerre des États-Unis' },
  { y: 1918, e: 'l’armistice du 11 novembre' },
  { y: 1919, e: 'la signature du traité de Versailles' },
];

export default {
  id: 'hg-guerre14', subject: 'histoire-geo', subjectName: 'Histoire-Géographie', grade: '1re', track: 'tronc-commun', prerequisites: ['hg-revolution'],
  domain: 'Histoire', title: 'La Première Guerre mondiale', emoji: '🪖', color: '#7f6a4f',
  summary: '1914-1918 : un conflit mondial, de la guerre de mouvement à la guerre des tranchées, Verdun, guerre totale, violences de masse et génocide des Arméniens, 1917, armistice et traité de Versailles.',
  lesson: {
    intro: 'La **Première Guerre mondiale** oppose deux camps : la **Triple-Entente** (France, Royaume-Uni, Russie, puis Italie et États-Unis) et les **Empires centraux** (Allemagne, Autriche-Hongrie, Empire ottoman). Elle fait environ **10 millions de morts** militaires.',
    rules: [
      { title: 'Le déclenchement', text: 'Le **28 juin 1914**, l’archiduc **François-Ferdinand** est assassiné à **Sarajevo**. Le jeu des alliances entraîne l’Europe dans la guerre en **août 1914**.', examples: [] },
      { title: 'De la guerre de mouvement aux tranchées', text: 'Après l’échec des offensives de 1914, le front se fige : c’est la **guerre de position** dans les **tranchées**. **Verdun** (février-décembre **1916**) devient le symbole des souffrances des soldats (« poilus »).', examples: [] },
      { title: 'Une guerre totale et des violences de masse', text: 'Toute la société est mobilisée : économie, femmes à l’arrière, propagande, empires coloniaux. Les civils sont touchés : en **1915**, l’Empire ottoman commet le **génocide des Arméniens**.', examples: [] },
      { title: '1917-1919 : le tournant et la fin', text: '**1917** : les **États-Unis** entrent en guerre ; la **Russie**, en révolution, sort du conflit (1918). L’**armistice** est signé le **11 novembre 1918**. Le **traité de Versailles** (28 juin 1919) impose de lourdes conditions à l’Allemagne.', examples: [] },
    ],
    pitfalls: ['L’armistice (1918) n’est pas la paix : la paix est signée à Versailles en 1919.', 'Verdun : 1916 ; ne pas confondre avec la bataille de la Somme (même année).', 'Les États-Unis entrent en guerre en 1917, pas en 1914.'],
    tip: 'Fil rouge : 1914 Sarajevo → 1916 Verdun → 1917 États-Unis → 1918 armistice → 1919 Versailles.',
  },
  generators: [...dateGenerators(DATES, 'Repères 1914-1919'), ...bankGenerators({
    notion: 'Première Guerre mondiale',
    qcm: [
      { q: 'Quel événement déclenche la crise de l’été 1914 ?', a: 'l’assassinat de l’archiduc François-Ferdinand à Sarajevo', d: ['l’invasion de la Pologne', 'la prise de la Bastille', 'la révolution russe'], e: 'Le 28 juin 1914, le jeu des alliances fait le reste.' },
      { q: 'Quelle bataille de 1916 symbolise la guerre des tranchées pour la France ?', a: 'Verdun', d: ['Waterloo', 'Stalingrad', 'Marignan'], e: 'De février à décembre 1916, des centaines de milliers de morts et de blessés.' },
      { q: 'Que signifie l’expression « guerre totale » ?', a: 'toute la société et l’économie sont mobilisées', d: ['une guerre très courte', 'une guerre sans civils', 'une guerre uniquement navale'], e: 'Industrie, femmes, propagande, colonies : tout est mobilisé.' },
      { q: 'Quel pays entre en guerre aux côtés de l’Entente en 1917 ?', a: 'les États-Unis', d: ['la Russie', 'l’Allemagne', 'le Japon'], e: 'Leur arrivée renforce l’Entente, tandis que la Russie sort du conflit.' },
      { q: 'Quand l’armistice est-il signé ?', a: 'le 11 novembre 1918', d: ['le 8 mai 1945', 'le 14 juillet 1919', 'le 28 juin 1914'], e: 'Le 11 novembre est aujourd’hui un jour de commémoration.' },
      { q: 'Quel peuple est victime d’un génocide commis par l’Empire ottoman en 1915 ?', a: 'les Arméniens', d: ['les Grecs', 'les Polonais', 'les Irlandais'], e: 'Plus d’un million de victimes.', l: 2 },
    ],
    vf: [
      { s: 'Le traité de Versailles est signé en 1919.', v: true, e: 'Le 28 juin 1919, cinq ans jour pour jour après l’attentat de Sarajevo.' },
      { s: 'La guerre des tranchées commence dès les premiers jours d’août 1914.', v: false, e: 'Après l’échec des offensives de 1914, le front se fige à la fin de l’année.' },
      { s: 'Les colonies ont participé à l’effort de guerre.', v: true, e: 'Soldats et travailleurs coloniaux ont été mobilisés.' },
      { s: 'L’armistice du 11 novembre 1918 est le traité de paix.', v: false, e: 'C’est un arrêt des combats ; la paix est signée à Versailles.' },
    ],
  })],
};
