// Terminale (spécialité SVT) – Méiose, fécondation et brassage génétique.
import { bankGenerators } from '../../bank.js';
import { pick } from '../../../core/utils.js';
import { calcul } from '../outils.js';

// Nombre diploïde de chromosomes (2n) de quelques espèces.
const ESPECES = [['l’être humain', 46], ['le chien', 78], ['le chat', 38], ['la drosophile', 8], ['le maïs', 20], ['le pois', 14], ['le cheval', 64]];
function genPloidie(rng) {
  const [nom, d] = pick(rng, ESPECES);
  return calcul({ notion: 'Méiose et fécondation', question: `Chez ${nom}, une cellule de l’organisme possède 2n = ${d} chromosomes. Combien de chromosomes possède un gamète ?`, label: 'n', value: d / 2, unit: 'chromosomes',
    hint: 'La méiose divise par deux le nombre de chromosomes : un gamète est haploïde (n).', explanation: `n = ${d} / 2 = ${d / 2} chromosomes.` });
}
function genBrassage(rng, level) {
  const n = pick(rng, level === 1 ? [2, 3] : [2, 3, 4, 5]);
  return calcul({ notion: 'Brassage génétique', question: `Un organisme possède ${n} paires de chromosomes (2n = ${2 * n}). Par le seul brassage interchromosomique, combien de gamètes génétiquement différents peut-il produire (sans crossing-over) ?`, label: 'Nombre de gamètes', value: 2 ** n,
    hint: 'Chaque paire se répartit au hasard : 2 possibilités par paire, soit 2ⁿ combinaisons.', explanation: `2^${n} = ${2 ** n} combinaisons (chez l’humain : 2²³ ≈ 8 millions !).` });
}

export default {
  id: 'svt-meiose', subject: 'svt', subjectName: 'SVT', grade: 'Tle', track: 'specialite', prerequisites: ['svt-genetique'],
  domain: 'Génétique', title: 'Méiose et brassage génétique', emoji: '🧫', color: '#8e44ad',
  summary: 'Cellules diploïdes et haploïdes, méiose (deux divisions, quatre cellules haploïdes), brassages interchromosomique et intrachromosomique (crossing-over), fécondation et diversité des individus.',
  lesson: {
    intro: 'La **reproduction sexuée** produit des individus tous **différents**. Deux mécanismes en sont responsables : la **méiose** et la **fécondation**.',
    rules: [
      { title: 'Diploïde et haploïde', text: 'Les cellules du corps sont **diploïdes** (**2n** chromosomes, par paires). Les **gamètes** sont **haploïdes** (**n** chromosomes). Chez l’être humain : 2n = 46, n = 23.', examples: [] },
      { title: 'La méiose', text: 'Deux divisions successives après une seule réplication : une cellule diploïde donne **quatre cellules haploïdes**. La **première division** sépare les chromosomes homologues ; la seconde sépare les chromatides.', examples: [] },
      { title: 'Les brassages', text: '**Brassage intrachromosomique** : en prophase I, des **crossing-over** échangent des morceaux entre chromosomes homologues. **Brassage interchromosomique** : en anaphase I, chaque paire se répartit **au hasard** ($2^n$ combinaisons).', examples: ['Chez l’humain, 2²³ ≈ 8,4 millions de combinaisons, sans compter les crossing-over.'] },
      { title: 'La fécondation', text: 'La rencontre **aléatoire** de deux gamètes rétablit la diploïdie (n + n = 2n) et multiplie encore la diversité.', examples: [] },
    ],
    pitfalls: ['La mitose conserve le nombre de chromosomes ; la méiose le divise par deux.', 'Le crossing-over a lieu en prophase I, pas pendant la fécondation.', '2n désigne le nombre de chromosomes, pas le nombre de paires.'],
    tip: 'Méiose = « mé-moins » : moitié de chromosomes ; fécondation : on additionne n + n.',
  },
  generators: [genPloidie, genBrassage, ...bankGenerators({
    notion: 'Méiose et fécondation',
    qcm: [
      { q: 'Combien de cellules obtient-on à la fin d’une méiose ?', a: 'quatre cellules haploïdes', d: ['deux cellules diploïdes', 'deux cellules haploïdes', 'une seule cellule'], e: 'Deux divisions successives : 1 → 2 → 4 cellules à n chromosomes.' },
      { q: 'Pendant quelle phase ont lieu les crossing-over ?', a: 'la prophase I de la méiose', d: ['l’anaphase II', 'la fécondation', 'la mitose'], e: 'Les chromosomes homologues appariés échangent des fragments.', l: 2 },
      { q: 'Quel mécanisme répartit au hasard les chromosomes de chaque paire ?', a: 'le brassage interchromosomique (anaphase I)', d: ['la réplication', 'la mitose', 'la mutation'], e: 'Chaque paire se sépare indépendamment des autres.' },
      { q: 'Chez l’être humain, combien de chromosomes dans un spermatozoïde ?', a: '23', d: ['46', '22', '92'], e: 'Les gamètes sont haploïdes : n = 23.' },
      { q: 'Que rétablit la fécondation ?', a: 'la diploïdie (2n chromosomes)', d: ['l’haploïdie', 'les mutations', 'la méiose'], e: 'n (ovule) + n (spermatozoïde) = 2n.' },
    ],
    vf: [
      { s: 'La méiose produit des cellules génétiquement identiques.', v: false, e: 'Les brassages rendent les gamètes tous différents.' },
      { s: 'Les gamètes sont des cellules haploïdes.', v: true, e: 'Ils possèdent un seul exemplaire de chaque chromosome.' },
      { s: 'La fécondation contribue à la diversité génétique.', v: true, e: 'La rencontre des gamètes se fait au hasard.' },
      { s: 'La méiose comporte une seule division.', v: false, e: 'Elle comporte deux divisions successives.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre les étapes de la reproduction sexuée.', items: ['réplication de l’ADN', 'méiose (deux divisions)', 'formation des gamètes haploïdes', 'fécondation : cellule-œuf diploïde'], e: 'Réplication → méiose → gamètes → fécondation.', n: 'Cycle de vie' },
    ],
  })],
};
