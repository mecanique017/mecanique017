// Physique-chimie 3e – Gravitation, poids et masse.
import { bankGenerators } from '../bank.js';
import { calcul } from '../lycee/outils.js';

const fmt = (x) => String(Math.round(x * 100) / 100).replace('.', ',');

export default {
  id: 'pc3-gravitation', subject: 'physique-chimie', subjectName: 'Physique-chimie', domain: 'Mouvement et interactions', grade: '3e',
  prerequisites: ['sci-terre'],
  title: 'Gravitation, poids et masse', emoji: '🪐', color: '#8e44ad',
  summary: 'Interaction gravitationnelle, différence entre masse et poids, P = m × g sur Terre et sur la Lune, vitesse moyenne.',
  lesson: {
    intro: 'Deux objets qui ont une masse s’**attirent** : c’est l’**interaction gravitationnelle**. Elle explique la chute des objets et le mouvement des planètes.',
    rules: [
      { title: 'Masse et poids', text: 'La **masse** m (en **kg**) est la quantité de matière : elle est **la même partout**. Le **poids** P (en **newtons**, N) est la force d’attraction exercée par l’astre : il **dépend de l’astre**.', examples: ['Un astronaute garde sa masse sur la Lune, mais son poids y est environ 6 fois plus faible.'] },
      { title: 'P = m × g', text: 'Le poids se calcule par **P = m × g**. Sur Terre, **g ≈ 9,8 N/kg** ; sur la Lune, **g ≈ 1,6 N/kg**.', examples: ['m = 50 kg sur Terre : P = 50 × 9,8 = 490 N.'] },
      { title: 'Vitesse moyenne', text: 'La vitesse moyenne : **v = d / t**. Pour passer des m/s aux km/h, on multiplie par **3,6**.', examples: ['10 m/s = 36 km/h.'] },
    ],
    pitfalls: [
      'On dit « je pèse 50 kg », mais en physique 50 kg est une masse ; le poids vaut environ 490 N.',
      'Dans l’espace, on n’est pas « sans masse » : on est en impesanteur, mais la masse reste la même.',
    ],
    tip: 'Masse en kg (balance), poids en N (dynamomètre).',
  },
  generators: [
    function genPoidsTerre(rng) {
      const m = [2, 5, 10, 20, 45, 60, 70][Math.floor(rng() * 7)];
      return calcul({ notion: 'Poids', question: `Calcule le poids sur Terre d’un objet de masse m = ${m} kg (g = 9,8 N/kg).`, label: 'P', value: m * 9.8, unit: 'N', hint: 'P = m × g', explanation: `P = m × g = ${m} × 9,8 = ${fmt(m * 9.8)} N.` });
    },
    function genPoidsLune(rng) {
      const m = [10, 20, 50, 80, 100][Math.floor(rng() * 5)];
      return calcul({ notion: 'Poids', question: `Un astronaute équipé a une masse de ${m} kg. Calcule son poids sur la Lune (g = 1,6 N/kg).`, label: 'P', value: m * 1.6, unit: 'N', hint: 'P = m × g, avec g de la Lune', explanation: `P = ${m} × 1,6 = ${fmt(m * 1.6)} N. Sa masse, elle, reste ${m} kg.` });
    },
    function genVitesse(rng) {
      const d = [100, 200, 400, 1000][Math.floor(rng() * 4)], t = [10, 20, 50, 100][Math.floor(rng() * 4)];
      return calcul({ notion: 'Vitesse moyenne', question: `Un objet parcourt ${d} m en ${t} s. Calcule sa vitesse moyenne (en m/s).`, label: 'v', value: d / t, unit: 'm/s', hint: 'v = d / t', explanation: `v = d / t = ${d} / ${t} = ${fmt(d / t)} m/s.` });
    },
    ...bankGenerators({
      notion: 'Gravitation',
      hint: 'La masse ne change pas d’un astre à l’autre ; le poids, si.',
      qcm: [
        { q: 'Quelle est l’unité du poids ?', a: 'le newton (N)', d: ['le kilogramme (kg)', 'le gramme (g)', 'le joule (J)'], e: 'Le poids est une force : il s’exprime en newtons.' },
        { q: 'Quelle est l’unité de la masse ?', a: 'le kilogramme (kg)', d: ['le newton (N)', 'le watt (W)', 'le mètre (m)'], e: 'La masse se mesure avec une balance.' },
        { q: 'Un objet est emporté de la Terre sur la Lune. Que devient sa masse ?', a: 'elle ne change pas', d: ['elle est divisée par 6', 'elle devient nulle', 'elle double'], e: 'La masse est la quantité de matière : elle est la même partout.' },
        { q: 'Et son poids ?', a: 'il diminue (environ 6 fois plus faible)', d: ['il ne change pas', 'il augmente', 'il devient nul'], e: 'g est environ 6 fois plus petit sur la Lune.' },
        { q: 'Quelle interaction maintient la Lune en orbite autour de la Terre ?', a: 'l’interaction gravitationnelle', d: ['l’interaction électrique', 'le magnétisme', 'le vent solaire'], e: 'La Terre attire la Lune, qui tourne autour d’elle.' },
        { q: 'Avec quel instrument mesure-t-on un poids ?', a: 'un dynamomètre', d: ['une balance', 'un thermomètre', 'un voltmètre'], e: 'La balance mesure une masse.', l: 2 },
        { q: 'Combien font 20 m/s en km/h ?', a: '72 km/h', d: ['20 km/h', '5,6 km/h', '200 km/h'], e: '20 × 3,6 = 72 km/h.', l: 2 },
      ],
      vf: [
        { s: 'Sur la Lune, un astronaute a la même masse que sur Terre.', v: true, e: 'Seul son poids change.' },
        { s: 'Le poids d’un objet est le même partout dans l’Univers.', v: false, e: 'Il dépend de l’astre : P = m × g.' },
        { s: 'Plus deux objets sont proches, plus leur attraction gravitationnelle est forte.', v: true, e: 'L’attraction diminue quand la distance augmente.' },
        { s: 'Le Soleil attire les planètes du Système solaire.', v: true, e: 'C’est ce qui les maintient sur leurs orbites.' },
      ],
    }),
  ],
};
