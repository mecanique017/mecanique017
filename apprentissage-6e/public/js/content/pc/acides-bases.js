// Physique-chimie Terminale – Acides, bases et pH.
import { bankGenerators } from '../bank.js';
import { calcul } from '../lycee/outils.js';

export default {
  id: 'pctle-acides', subject: 'physique-chimie', subjectName: 'Physique-chimie', domain: 'Constitution et transformations de la matière', grade: 'Tle',
  prerequisites: ['pc-matiere', 'pc4-reactions'],
  title: 'Acides, bases et pH', emoji: '🧫', color: '#8e44ad',
  summary: 'Échelle de pH, couples acide/base selon Brønsted, pH = −log[H₃O⁺], dilution et sécurité.',
  lesson: {
    intro: 'Le **pH** mesure l’**acidité** d’une solution aqueuse. À 25 °C, l’échelle va de 0 à 14.',
    rules: [
      { title: 'L’échelle de pH', text: 'pH **< 7** : solution **acide** ; pH **= 7** : **neutre** ; pH **> 7** : **basique**. On le mesure au **pH-mètre** ou au **papier pH**.', examples: ['Jus de citron ≈ 2, eau pure ≈ 7, eau de Javel ≈ 12.'] },
      { title: 'Acides et bases de Brønsted', text: 'Un **acide** est une espèce capable de **céder un proton H⁺** ; une **base** peut **capter un proton H⁺**. Ils forment des **couples acide/base**.', examples: ['Couple CH₃COOH / CH₃COO⁻ (acide éthanoïque / ion éthanoate).'] },
      { title: 'pH et concentration', text: '**pH = −log [H₃O⁺]** (concentration en mol/L), donc **[H₃O⁺] = 10⁻ᵖᴴ**. Quand [H₃O⁺] est divisée par 10, le pH augmente de 1.', examples: ['[H₃O⁺] = 10⁻³ mol/L → pH = 3.'] },
    ],
    pitfalls: [
      'Diluer un acide fait monter son pH vers 7, sans jamais le dépasser.',
      'Sécurité : on verse toujours l’acide dans l’eau, jamais l’inverse ; lunettes et gants obligatoires.',
    ],
    tip: 'pH bas = beaucoup d’ions H₃O⁺ = très acide.',
  },
  generators: [
    function genPh(rng) {
      const n = 1 + Math.floor(rng() * 12);
      return calcul({ notion: 'pH', question: `Une solution a une concentration [H₃O⁺] = 10⁻${String(n).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]).join('')} mol/L. Calcule son pH.`, label: 'pH', value: n, unit: '', hint: 'pH = −log [H₃O⁺]', explanation: `pH = −log(10^−${n}) = ${n}. La solution est ${n < 7 ? 'acide' : n === 7 ? 'neutre' : 'basique'}.` });
    },
    ...bankGenerators({
      notion: 'Acides et bases',
      hint: 'pH < 7 acide, = 7 neutre, > 7 basique.',
      qcm: [
        { q: 'Une solution de pH = 3 est…', a: 'acide', d: ['neutre', 'basique', 'impossible'], e: 'pH < 7 : solution acide.' },
        { q: 'Une solution de pH = 11 est…', a: 'basique', d: ['acide', 'neutre', 'saturée'], e: 'pH > 7 : solution basique.' },
        { q: 'Selon Brønsted, un acide est une espèce capable de…', a: 'céder un proton H⁺', d: ['capter un proton H⁺', 'céder un électron', 'capter un neutron'], e: 'La base, elle, capte un proton H⁺.' },
        { q: 'On dilue 10 fois une solution d’acide fort de pH = 2. Son nouveau pH vaut…', a: '3', d: ['1', '20', '0,2'], e: '[H₃O⁺] est divisée par 10 : le pH augmente de 1.', l: 2 },
        { q: 'Quelle est la base conjuguée de l’acide éthanoïque CH₃COOH ?', a: 'l’ion éthanoate CH₃COO⁻', d: ['H₃O⁺', 'CH₃COOH₂⁺', 'HO⁻'], e: 'CH₃COOH cède un H⁺ et devient CH₃COO⁻.', l: 3 },
        { q: 'Quelle règle de sécurité respecter pour diluer un acide concentré ?', a: 'verser l’acide dans l’eau', d: ['verser l’eau dans l’acide', 'chauffer d’abord l’acide', 'goûter la solution'], e: 'Verser l’eau dans l’acide peut provoquer des projections dangereuses.' },
      ],
      vf: [
        { s: 'L’eau pure à 25 °C a un pH de 7.', v: true, e: 'Elle est neutre.' },
        { s: 'Plus le pH est petit, plus la solution est acide.', v: true, e: 'Un pH bas correspond à beaucoup d’ions H₃O⁺.' },
        { s: 'En diluant un acide, on peut obtenir un pH supérieur à 7.', v: false, e: 'Le pH se rapproche de 7 sans le dépasser.' },
        { s: 'Une base capte un proton H⁺.', v: true, e: 'C’est la définition de Brønsted.' },
      ],
      cat: [
        { label: 'les solutions ACIDES', members: ['jus de citron', 'vinaigre', 'soda', 'jus d’orange'], others: ['eau de Javel', 'savon', 'eau pure', 'bicarbonate de soude dissous'], e: 'Leur pH est inférieur à 7.', n: 'pH' },
      ],
    }),
  ],
};
