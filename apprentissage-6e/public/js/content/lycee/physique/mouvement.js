// 2nde – Physique-chimie : mouvement et forces (vitesse, principe d'inertie, poids).
import { bankGenerators } from '../../bank.js';
import { pick, randInt, fmt, round } from '../../../core/utils.js';
import { calcul } from '../outils.js';

function genVitesse(rng, level) {
  if (level >= 2 && rng() < 0.5) {
    const v = pick(rng, [5, 10, 15, 20, 25, 30]);
    return calcul({ notion: 'Vitesse', question: `Un objet se déplace à ${v} m/s. Convertis cette vitesse en km/h.`, label: 'v', value: v * 3.6, unit: 'km/h',
      hint: '1 m/s = 3,6 km/h (on multiplie par 3,6).', explanation: `${v} × 3,6 = ${fmt(round(v * 3.6))} km/h.` });
  }
  const v = randInt(rng, 2, level === 1 ? 10 : 30), t = pick(rng, [2, 4, 5, 8, 10, 20]);
  return calcul({ notion: 'Vitesse', question: `Un cycliste parcourt ${v * t} m en ${t} s à vitesse constante. Calcule sa vitesse.`, label: 'v', value: v, unit: 'm/s',
    hint: 'v = d / t (d en m, t en s).', explanation: `v = d / t = ${v * t} / ${t} = ${v} m/s.` });
}
function genPoids(rng, level) {
  const astre = level >= 2 ? pick(rng, [['la Terre', 9.8], ['la Lune', 1.6]]) : ['la Terre', 9.8];
  const m = level === 1 ? pick(rng, [1, 2, 5, 10, 20, 50]) : randInt(rng, 2, 80);
  return calcul({ notion: 'Poids', question: `Calcule le poids d’un objet de masse ${m} kg sur ${astre[0]} (g = ${fmt(astre[1])} N/kg).`, label: 'P', value: m * astre[1], unit: 'N',
    hint: 'P = m × g (m en kg, g en N/kg, P en newtons).', explanation: `P = ${m} × ${fmt(astre[1])} = ${fmt(round(m * astre[1]))} N.` });
}

export default {
  id: 'pc-mouvement', subject: 'physique-chimie', subjectName: 'Physique-chimie', grade: '2nde', track: 'tronc-commun', prerequisites: ['sci-energie'],
  domain: 'Mouvement et interactions', title: 'Mouvement et forces', emoji: '🚀', color: '#2980b9',
  summary: 'Référentiel et trajectoire, vitesse (v = d/t, conversions), forces et principe d’inertie, interaction réciproque, poids (P = m × g).',
  lesson: {
    intro: 'Pour décrire un **mouvement**, on choisit d’abord un **référentiel**. Les **forces** expliquent pourquoi un mouvement change… ou ne change pas.',
    rules: [
      { title: 'Référentiel et trajectoire', text: 'Le mouvement dépend du **référentiel** choisi (objet de référence). La **trajectoire** est l’ensemble des positions occupées : rectiligne, circulaire, curviligne.', examples: ['Dans un train, un passager assis est immobile par rapport au train mais en mouvement par rapport au quai.'] },
      { title: 'La vitesse', text: 'Vitesse moyenne : $v = \\dfrac{d}{t}$ (m/s). Pour passer de m/s à km/h, on **multiplie par 3,6**.', examples: ['10 m/s = 36 km/h.'] },
      { title: 'Principe d’inertie', text: 'Si les forces qui s’exercent sur un objet **se compensent** (ou s’il n’y en a pas), l’objet est **immobile** ou en **mouvement rectiligne uniforme**. Si son mouvement change (vitesse ou direction), c’est que les forces ne se compensent pas.', examples: [] },
      { title: 'Interactions et poids', text: 'Une interaction met en jeu **deux forces opposées** de même valeur (A sur B et B sur A). Le **poids** est la force exercée par un astre : $P = m \\times g$ (sur Terre, $g \\approx 9{,}8$ N/kg).', examples: ['Masse 50 kg : P ≈ 490 N sur Terre, 80 N sur la Lune.'] },
    ],
    pitfalls: ['La masse (kg) ne change pas d’un astre à l’autre ; le poids (N) change.', 'Un objet en mouvement rectiligne uniforme n’a pas besoin d’une force « qui le pousse ».', 'Pour convertir des km/h en m/s, on divise par 3,6.'],
    tip: 'Masse en kilogrammes, poids en newtons : deux grandeurs, deux unités.',
  },
  generators: [genVitesse, genPoids, ...bankGenerators({
    notion: 'Forces et inertie',
    qcm: [
      { q: 'Un palet glisse sur la glace en ligne droite à vitesse constante. Que peut-on dire des forces qui s’exercent sur lui ?', a: 'elles se compensent', d: ['il n’y a aucune force', 'une force le pousse vers l’avant', 'son poids est nul'], e: 'Mouvement rectiligne uniforme ⇔ forces qui se compensent (principe d’inertie).' },
      { q: 'Quelle est l’unité d’une force ?', a: 'le newton (N)', d: ['le kilogramme (kg)', 'le joule (J)', 'le watt (W)'], e: 'Les forces, dont le poids, s’expriment en newtons.' },
      { q: 'Le poids d’un objet sur la Lune est…', a: 'plus faible que sur Terre', d: ['identique', 'plus grand', 'nul'], e: 'g est environ 6 fois plus petit sur la Lune ; la masse, elle, ne change pas.' },
      { q: 'Dans le référentiel terrestre, la trajectoire d’une balle lâchée sans vitesse est…', a: 'rectiligne (verticale)', d: ['circulaire', 'parabolique', 'immobile'], e: 'Lâchée sans vitesse initiale, elle tombe verticalement.' },
      { q: 'La Terre attire la Lune. Que fait la Lune ?', a: 'elle attire la Terre avec une force de même valeur', d: ['rien', 'elle repousse la Terre', 'elle l’attire beaucoup moins fort'], e: 'Principe des actions réciproques : forces opposées, même valeur.', l: 2 },
    ],
    vf: [
      { s: 'Un mouvement peut être décrit sans préciser de référentiel.', v: false, e: 'Le mouvement dépend toujours du référentiel choisi.' },
      { s: 'La masse d’un astronaute est la même sur Terre et sur la Lune.', v: true, e: 'C’est son poids qui change.' },
      { s: '36 km/h correspondent à 10 m/s.', v: true, e: '36 / 3,6 = 10.' },
      { s: 'Si un objet ralentit, les forces qui s’exercent sur lui se compensent.', v: false, e: 'Un changement de vitesse indique que les forces ne se compensent pas.', l: 2 },
    ],
  })],
};
