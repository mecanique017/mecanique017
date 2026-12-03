// Physique-chimie 3e – Tension, intensité, loi d'Ohm, puissance et énergie.
import { bankGenerators } from '../bank.js';
import { calcul } from '../lycee/outils.js';

const R = (rng) => [10, 20, 47, 50, 100, 220][Math.floor(rng() * 6)];
const I = (rng) => [0.1, 0.2, 0.05, 0.5, 0.3][Math.floor(rng() * 5)];
const fmt = (x) => String(Math.round(x * 1000) / 1000).replace('.', ',');

export default {
  id: 'pc3-electricite', subject: 'physique-chimie', subjectName: 'Physique-chimie', domain: 'Électricité', grade: '3e',
  prerequisites: ['pc5-circuits'],
  title: 'Loi d’Ohm, puissance et énergie', emoji: '⚡', color: '#8e44ad',
  summary: 'Tension (volt) et intensité (ampère), loi d’Ohm U = R × I, puissance P = U × I et énergie E = P × t.',
  lesson: {
    intro: 'Pour décrire un circuit, on mesure la **tension** U (en **volts**, V, au **voltmètre** branché en **dérivation**) et l’**intensité** I (en **ampères**, A, à l’**ampèremètre** branché en **série**).',
    rules: [
      { title: 'La loi d’Ohm', text: 'Pour une **résistance** R (en **ohms**, Ω) : **U = R × I**. Donc **I = U / R** et **R = U / I**.', examples: ['R = 100 Ω et I = 0,05 A : U = 100 × 0,05 = 5 V.'] },
      { title: 'La puissance', text: 'La **puissance** électrique (en **watts**, W) d’un appareil : **P = U × I**.', examples: ['Une lampe sous 230 V parcourue par 0,05 A : P = 230 × 0,05 = 11,5 W.'] },
      { title: 'L’énergie', text: 'L’**énergie** consommée : **E = P × t**. Avec P en watts et t en secondes, E est en **joules** (J) ; avec P en kW et t en heures, E est en **kilowattheures** (kWh), l’unité des factures.', examples: ['Un radiateur de 2 kW allumé 3 h consomme 2 × 3 = 6 kWh.'] },
    ],
    pitfalls: [
      'Convertis les milliampères : 50 mA = 0,05 A.',
      'Voltmètre en dérivation, ampèremètre en série : jamais l’inverse.',
    ],
    tip: 'U = R × I : « Uri » pour se souvenir de l’ordre.',
  },
  generators: [
    function genOhmU(rng) {
      const r = R(rng), i = I(rng);
      return calcul({ notion: 'Loi d’Ohm', question: `Une résistance R = ${r} Ω est parcourue par un courant I = ${fmt(i)} A. Calcule la tension U à ses bornes (en V).`, label: 'U', value: r * i, unit: 'V', hint: 'U = R × I', explanation: `U = R × I = ${r} × ${fmt(i)} = ${fmt(r * i)} V.` });
    },
    function genOhmI(rng) {
      const r = R(rng), i = I(rng), u = Math.round(r * i * 1000) / 1000;
      return calcul({ notion: 'Loi d’Ohm', question: `Une tension U = ${fmt(u)} V est appliquée à une résistance R = ${r} Ω. Calcule l’intensité I (en A).`, label: 'I', value: i, unit: 'A', hint: 'I = U / R', explanation: `I = U / R = ${fmt(u)} / ${r} = ${fmt(i)} A.` });
    },
    function genPuissance(rng) {
      const u = [6, 12, 230][Math.floor(rng() * 3)], i = [0.5, 2, 0.1, 4][Math.floor(rng() * 4)];
      return calcul({ notion: 'Puissance', question: `Un appareil fonctionne sous U = ${u} V et est parcouru par I = ${fmt(i)} A. Calcule sa puissance P (en W).`, label: 'P', value: u * i, unit: 'W', hint: 'P = U × I', explanation: `P = U × I = ${u} × ${fmt(i)} = ${fmt(u * i)} W.` });
    },
    function genEnergie(rng) {
      const p = [1, 2, 1.5, 0.5][Math.floor(rng() * 4)], t = [2, 3, 4, 10][Math.floor(rng() * 4)];
      return calcul({ notion: 'Énergie', question: `Un appareil de puissance ${fmt(p)} kW fonctionne pendant ${t} h. Calcule l’énergie consommée (en kWh).`, label: 'E', value: p * t, unit: 'kWh', hint: 'E = P × t', explanation: `E = P × t = ${fmt(p)} × ${t} = ${fmt(p * t)} kWh.` });
    },
    ...bankGenerators({
      notion: 'Grandeurs électriques',
      hint: 'Tension en volts, intensité en ampères, résistance en ohms, puissance en watts.',
      qcm: [
        { q: 'Avec quel appareil mesure-t-on une tension ?', a: 'un voltmètre, branché en dérivation', d: ['un ampèremètre, branché en série', 'un voltmètre, branché en série', 'un thermomètre'], e: 'Le voltmètre se branche aux bornes du dipôle.' },
        { q: 'Avec quel appareil mesure-t-on une intensité ?', a: 'un ampèremètre, branché en série', d: ['un voltmètre, branché en dérivation', 'un ohmmètre, branché en série', 'une balance'], e: 'L’ampèremètre est traversé par le courant : il est placé dans la boucle.' },
        { q: 'Quelle est l’unité de la résistance électrique ?', a: 'l’ohm (Ω)', d: ['le volt (V)', 'l’ampère (A)', 'le watt (W)'], e: 'On la mesure avec un ohmmètre.' },
        { q: 'Quelle unité trouve-t-on sur les factures d’électricité ?', a: 'le kilowattheure (kWh)', d: ['le watt', 'le volt', 'l’ampère'], e: 'C’est une unité d’énergie.', l: 2 },
        { q: 'Combien vaut 250 mA en ampères ?', a: '0,25 A', d: ['2,5 A', '25 A', '250 A'], e: '1 A = 1 000 mA.', l: 2 },
      ],
      vf: [
        { s: 'La loi d’Ohm s’écrit U = R × I.', v: true, e: 'U en volts, R en ohms, I en ampères.' },
        { s: 'Un ampèremètre se branche en dérivation.', v: false, e: 'Il se branche en série.' },
        { s: 'La puissance s’exprime en watts.', v: true, e: 'P = U × I.' },
        { s: 'Le kilowattheure est une unité de puissance.', v: false, e: 'C’est une unité d’énergie.' },
      ],
    }),
  ],
};
