// Terminale – Histoire : la Seconde Guerre mondiale (1939-1945).
import { bankGenerators } from '../../bank.js';
import { dateGenerators } from '../outils.js';

const DATES = [
  { y: 1939, e: 'l’invasion de la Pologne par l’Allemagne' },
  { y: 1940, e: 'l’appel du 18 juin du général de Gaulle' },
  { y: 1941, e: 'l’attaque japonaise de Pearl Harbor' },
  { y: 1943, e: 'la victoire soviétique de Stalingrad' },
  { y: 1944, e: 'le débarquement en Normandie' },
  { y: 1945, e: 'la capitulation de l’Allemagne nazie' },
];

export default {
  id: 'hg-guerre39', subject: 'histoire-geo', subjectName: 'Histoire-Géographie', grade: 'Tle', track: 'tronc-commun', prerequisites: ['hg-guerre14'],
  domain: 'Histoire', title: 'La Seconde Guerre mondiale', emoji: '🕊️', color: '#34495e',
  summary: '1939-1945 : une guerre d’anéantissement, les grandes phases, la Shoah, la France de Vichy, la collaboration et la Résistance, la victoire des Alliés et le bilan humain.',
  lesson: {
    intro: 'La **Seconde Guerre mondiale** est le conflit le plus meurtrier de l’histoire : plus de **60 millions de morts**, en majorité des **civils**.',
    rules: [
      { title: 'Les grandes phases', text: '**1er septembre 1939** : l’Allemagne nazie envahit la **Pologne**. **1940** : défaite de la France. **Juin 1941** : l’Allemagne attaque l’**URSS** ; **décembre 1941** : le Japon attaque **Pearl Harbor**, les **États-Unis** entrent en guerre. **1942-1943** : tournant (Stalingrad, victoire soviétique en février 1943). **6 juin 1944** : débarquement en **Normandie**.', examples: [] },
      { title: 'La Shoah', text: 'Les nazis organisent l’extermination des **Juifs** d’Europe : fusillades de masse puis **centres de mise à mort** (Auschwitz-Birkenau…). Environ **6 millions** de Juifs sont assassinés. Les Tsiganes sont aussi victimes d’un génocide.', examples: [] },
      { title: 'La France dans la guerre', text: 'Après l’**armistice** de juin 1940, le **régime de Vichy** du maréchal **Pétain** met fin à la République et choisit la **collaboration** avec l’Allemagne (lois antisémites, rafle du Vél’ d’Hiv en 1942). Le **18 juin 1940**, le général **de Gaulle** lance un appel à la résistance depuis Londres. **Jean Moulin** unifie la Résistance intérieure (CNR, 1943).', examples: [] },
      { title: 'La fin de la guerre', text: 'L’Allemagne capitule le **8 mai 1945**. Après les bombardements atomiques d’**Hiroshima** (6 août) et de **Nagasaki** (9 août), le Japon capitule le **2 septembre 1945**. L’**ONU** est créée en 1945.', examples: [] },
    ],
    pitfalls: ['Le 8 mai 1945 marque la fin de la guerre en Europe, pas dans le Pacifique.', 'Vichy n’est pas la France libre : la France libre est celle de de Gaulle, à Londres.', 'Le débarquement en Normandie date du 6 juin 1944.'],
    tip: 'Fil rouge : 1939 Pologne → 1940 défaite et appel du 18 juin → 1941 guerre mondiale → 1943 Stalingrad → 1944 Normandie → 1945 capitulations.',
  },
  generators: [...dateGenerators(DATES, 'Repères 1939-1945'), ...bankGenerators({
    notion: 'Seconde Guerre mondiale',
    qcm: [
      { q: 'Quel événement déclenche la Seconde Guerre mondiale en Europe ?', a: 'l’invasion de la Pologne par l’Allemagne (1er septembre 1939)', d: ['l’attentat de Sarajevo', 'le débarquement en Normandie', 'la crise de Cuba'], e: 'Le Royaume-Uni et la France déclarent la guerre à l’Allemagne le 3 septembre.' },
      { q: 'Comment appelle-t-on le génocide des Juifs d’Europe par les nazis ?', a: 'la Shoah', d: ['la Terreur', 'le Blitz', 'la guerre froide'], e: 'Environ 6 millions de Juifs sont assassinés.' },
      { q: 'Qui dirige le régime de Vichy ?', a: 'le maréchal Pétain', d: ['le général de Gaulle', 'Jean Moulin', 'Clemenceau'], e: 'Vichy met fin à la IIIe République et collabore avec l’Allemagne.' },
      { q: 'Que se passe-t-il le 6 juin 1944 ?', a: 'le débarquement allié en Normandie', d: ['la capitulation allemande', 'l’attaque de Pearl Harbor', 'l’appel du 18 juin'], e: 'C’est le « D-Day », début de la libération de l’Europe de l’Ouest.' },
      { q: 'Quelle bataille marque le tournant de la guerre sur le front de l’Est ?', a: 'Stalingrad', d: ['Verdun', 'Waterloo', 'Austerlitz'], e: 'La victoire soviétique de février 1943 brise l’avancée allemande.' },
      { q: 'Qui unifie la Résistance intérieure en créant le Conseil national de la Résistance (1943) ?', a: 'Jean Moulin', d: ['Philippe Pétain', 'Charles de Gaulle à Vichy', 'Pierre Laval'], e: 'Envoyé par de Gaulle, il est arrêté et meurt en 1943.', l: 2 },
    ],
    vf: [
      { s: 'Le 8 mai 1945 marque la fin de la guerre en Europe.', v: true, e: 'L’Allemagne capitule ; le Japon capitule le 2 septembre 1945.' },
      { s: 'Le régime de Vichy a résisté à l’occupant.', v: false, e: 'Il a choisi la collaboration avec l’Allemagne nazie.' },
      { s: 'Les États-Unis entrent en guerre après l’attaque de Pearl Harbor.', v: true, e: 'Le 7 décembre 1941.' },
      { s: 'La majorité des victimes de la Seconde Guerre mondiale sont des civils.', v: true, e: 'Bombardements, génocides, famines et répressions.' },
    ],
  })],
};
