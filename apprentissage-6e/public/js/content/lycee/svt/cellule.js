// 2nde – SVT : la cellule, unité du vivant.
import { bankGenerators } from '../../bank.js';
import { pick, fmt } from '../../../core/utils.js';
import { calcul } from '../outils.js';

function genTaille(rng) {
  // Taille réelle = taille mesurée / grossissement.
  const g = pick(rng, [100, 200, 400, 1000]), reel = pick(rng, [10, 20, 25, 50, 100]);
  const mesure = (reel * g) / 1000; // en mm sur la photo
  return calcul({ notion: 'Échelle du vivant', question: `Sur une photo prise au microscope (grossissement ×${g}), une cellule mesure ${fmt(mesure)} mm. Quelle est sa taille réelle en micromètres (1 mm = 1 000 µm) ?`, label: 'Taille réelle', value: reel, unit: 'µm',
    hint: 'Taille réelle = taille mesurée ÷ grossissement ; puis convertir les mm en µm (× 1 000).', explanation: `${fmt(mesure)} mm ÷ ${g} = ${fmt(reel / 1000)} mm = ${reel} µm.` });
}

export default {
  id: 'svt-cellule', subject: 'svt', subjectName: 'SVT', grade: '2nde', track: 'tronc-commun', prerequisites: ['sci-vivant'],
  domain: 'Le vivant et son évolution', title: 'La cellule, unité du vivant', emoji: '🔬', color: '#27ae60',
  summary: 'Tous les êtres vivants sont faits de cellules ; cellules eucaryotes et procaryotes, organites (noyau, mitochondries, chloroplastes), échelle du micromètre, métabolisme (autotrophes et hétérotrophes).',
  lesson: {
    intro: 'Tous les êtres vivants, de la bactérie à l’être humain, sont constitués d’une ou de plusieurs **cellules** : c’est l’**unité du vivant**.',
    rules: [
      { title: 'Une organisation commune', text: 'Toute cellule possède une **membrane plasmique** qui la délimite, un **cytoplasme** et de l’**ADN**, support de l’information génétique.', examples: [] },
      { title: 'Eucaryotes et procaryotes', text: 'Les cellules **eucaryotes** (animaux, végétaux, champignons) ont un **noyau** contenant l’ADN et des **organites** (mitochondries…). Les **procaryotes** (bactéries) n’ont **pas de noyau** : leur ADN est libre dans le cytoplasme.', examples: ['Les cellules végétales ont en plus une paroi, des chloroplastes et une grande vacuole.'] },
      { title: 'Une échelle microscopique', text: 'Une cellule mesure en général de **1 à 100 micromètres** (1 µm = 0,001 mm). Taille réelle = taille mesurée ÷ grossissement.', examples: [] },
      { title: 'Le métabolisme', text: 'Les cellules **chlorophylliennes** sont **autotrophes** : elles fabriquent leur matière organique par **photosynthèse** (dans les chloroplastes). Les autres sont **hétérotrophes**. La **respiration**, dans les mitochondries, libère l’énergie des nutriments.', examples: [] },
    ],
    pitfalls: ['Les bactéries ont de l’ADN, mais pas de noyau.', 'Les végétaux respirent aussi (jour et nuit), en plus de faire la photosynthèse.', 'Ne pas confondre grossissement et taille réelle.'],
    tip: 'Eu-caryote = « vrai noyau » ; pro-caryote = « avant le noyau ».',
  },
  generators: [genTaille, ...bankGenerators({
    notion: 'La cellule',
    qcm: [
      { q: 'Quelle structure est présente dans TOUTES les cellules ?', a: 'une membrane plasmique', d: ['un noyau', 'des chloroplastes', 'une paroi'], e: 'Membrane, cytoplasme et ADN sont communs à toutes les cellules.' },
      { q: 'Qu’est-ce qui distingue une cellule procaryote ?', a: 'elle n’a pas de noyau', d: ['elle n’a pas d’ADN', 'elle est toujours végétale', 'elle n’a pas de membrane'], e: 'Chez les bactéries, l’ADN est libre dans le cytoplasme.' },
      { q: 'Dans quel organite se déroule la photosynthèse ?', a: 'le chloroplaste', d: ['la mitochondrie', 'le noyau', 'la vacuole'], e: 'La chlorophylle des chloroplastes capte l’énergie lumineuse.' },
      { q: 'Quel organite produit l’énergie utilisable par la cellule grâce à la respiration ?', a: 'la mitochondrie', d: ['le chloroplaste', 'la paroi', 'la membrane'], e: 'La respiration cellulaire a lieu dans les mitochondries.' },
      { q: 'Combien de micromètres dans un millimètre ?', a: '1 000', d: ['10', '100', '1 000 000'], e: '1 mm = 1 000 µm.' },
      { q: 'Un organisme autotrophe…', a: 'fabrique sa matière organique à partir de matière minérale', d: ['mange d’autres êtres vivants', 'n’a pas de cellules', 'ne respire pas'], e: 'Exemple : les plantes vertes, grâce à la photosynthèse.' },
    ],
    vf: [
      { s: 'Les bactéries ne possèdent pas d’ADN.', v: false, e: 'Elles ont de l’ADN, mais pas de noyau.' },
      { s: 'Une cellule végétale possède une paroi.', v: true, e: 'La paroi rigide (cellulose) entoure la membrane.' },
      { s: 'Les plantes ne respirent pas.', v: false, e: 'Toutes les cellules respirent, y compris celles des plantes.' },
      { s: 'Le noyau d’une cellule eucaryote contient l’ADN.', v: true, e: 'C’est là qu’est stockée l’information génétique.' },
    ],
    cat: [
      { label: 'tous les éléments d’une cellule VÉGÉTALE absents des cellules animales', members: ['la paroi', 'les chloroplastes', 'la grande vacuole'], others: ['le noyau', 'la membrane', 'les mitochondries', 'le cytoplasme'], e: 'Noyau, membrane, cytoplasme et mitochondries sont communs aux deux.', n: 'Cellule animale et végétale' },
    ],
  })],
};
