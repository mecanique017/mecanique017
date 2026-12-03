// Physique-chimie 1re – Ondes et signaux.
import { bankGenerators } from '../bank.js';
import { calcul } from '../lycee/outils.js';

const fmt = (x) => String(Math.round(x * 1000) / 1000).replace('.', ',');

export default {
  id: 'pc1-ondes', subject: 'physique-chimie', subjectName: 'Physique-chimie', domain: 'Ondes et signaux', grade: '1re',
  prerequisites: ['pc4-lumiere-son'],
  title: 'Ondes mécaniques périodiques', emoji: '🌊', color: '#8e44ad',
  summary: 'Onde mécanique progressive, célérité, période et fréquence, longueur d’onde λ = v × T.',
  lesson: {
    intro: 'Une **onde mécanique progressive** est la propagation d’une **perturbation** dans un milieu matériel, **sans transport de matière** mais avec **transport d’énergie**.',
    rules: [
      { title: 'Célérité', text: 'La **célérité** v (en m/s) est la vitesse de propagation de l’onde : **v = d / Δt**. Elle dépend du **milieu**.', examples: ['Son dans l’air : environ 340 m/s ; dans l’eau : environ 1 500 m/s.'] },
      { title: 'Période et fréquence', text: 'Une onde **périodique** se répète : la **période** T (en s) est la durée d’un motif, la **fréquence** f = **1 / T** (en Hz).', examples: ['T = 0,002 s → f = 1 / 0,002 = 500 Hz.'] },
      { title: 'Longueur d’onde', text: 'La **longueur d’onde** λ (en m) est la distance parcourue par l’onde pendant une période : **λ = v × T = v / f**.', examples: ['Son de 340 Hz dans l’air : λ = 340 / 340 = 1 m.'] },
    ],
    pitfalls: [
      'Une onde ne transporte pas de matière : le bouchon sur l’eau monte et descend sans avancer.',
      'La fréquence ne change pas quand l’onde change de milieu ; la célérité et la longueur d’onde, si.',
    ],
    tip: 'λ = v × T : « la longueur d’onde, c’est le chemin parcouru en une période ».',
  },
  generators: [
    function genFreq(rng) {
      const T = [0.01, 0.002, 0.005, 0.02, 0.001][Math.floor(rng() * 5)];
      return calcul({ notion: 'Fréquence', question: `Une onde a une période T = ${fmt(T)} s. Calcule sa fréquence f (en Hz).`, label: 'f', value: 1 / T, unit: 'Hz', hint: 'f = 1 / T', explanation: `f = 1 / T = 1 / ${fmt(T)} = ${fmt(1 / T)} Hz.` });
    },
    function genLambda(rng) {
      const v = [340, 1500][Math.floor(rng() * 2)], f = [170, 340, 500, 1000][Math.floor(rng() * 4)];
      return calcul({ notion: 'Longueur d’onde', question: `Un son de fréquence f = ${f} Hz se propage à v = ${v} m/s. Calcule sa longueur d’onde λ (en m).`, label: 'λ', value: v / f, unit: 'm', hint: 'λ = v / f', explanation: `λ = v / f = ${v} / ${f} = ${fmt(v / f)} m.` });
    },
    function genCelerite(rng) {
      const d = [17, 34, 68, 150][Math.floor(rng() * 4)], t = [0.05, 0.1, 0.2][Math.floor(rng() * 3)];
      return calcul({ notion: 'Célérité', question: `Une perturbation parcourt ${d} m en ${fmt(t)} s. Calcule la célérité de l’onde (en m/s).`, label: 'v', value: d / t, unit: 'm/s', hint: 'v = d / Δt', explanation: `v = ${d} / ${fmt(t)} = ${fmt(d / t)} m/s.` });
    },
    ...bankGenerators({
      notion: 'Ondes',
      hint: 'Une onde transporte de l’énergie, pas de matière.',
      qcm: [
        { q: 'Une onde mécanique progressive transporte…', a: 'de l’énergie, sans transport de matière', d: ['de la matière', 'de la matière et de l’énergie', 'rien du tout'], e: 'Le milieu est perturbé localement puis revient à sa position.' },
        { q: 'Quelle relation lie période et fréquence ?', a: 'f = 1 / T', d: ['f = T', 'f = v × T', 'f = λ × T'], e: 'La fréquence est le nombre de périodes par seconde.' },
        { q: 'Quelle est l’unité de la longueur d’onde ?', a: 'le mètre', d: ['le hertz', 'la seconde', 'le m/s'], e: 'λ est une distance.' },
        { q: 'Un son passe de l’air à l’eau. Quelle grandeur ne change pas ?', a: 'la fréquence', d: ['la célérité', 'la longueur d’onde', 'aucune'], e: 'La fréquence est imposée par la source.', l: 3 },
        { q: 'Une onde lumineuse est-elle une onde mécanique ?', a: 'non, elle peut se propager dans le vide', d: ['oui, comme le son', 'oui, mais seulement dans l’eau', 'non, elle ne se propage pas'], e: 'Une onde mécanique a besoin d’un milieu matériel ; la lumière non.', l: 2 },
      ],
      vf: [
        { s: 'Un bouchon posé sur l’eau avance avec la vague.', v: false, e: 'Il oscille sur place : l’onde ne transporte pas de matière.' },
        { s: 'λ = v × T.', v: true, e: 'Distance parcourue par l’onde pendant une période.' },
        { s: 'La célérité d’une onde mécanique dépend du milieu.', v: true, e: 'Le son va plus vite dans l’eau que dans l’air.' },
        { s: 'Plus la période est grande, plus la fréquence est grande.', v: false, e: 'f = 1 / T : elles varient en sens inverse.' },
      ],
    }),
  ],
};
