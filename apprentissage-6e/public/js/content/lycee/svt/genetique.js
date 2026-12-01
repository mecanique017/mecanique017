// 1re – SVT : l'ADN, sa réplication et ses mutations.
import { bankGenerators } from '../../bank.js';
import { pick, randInt } from '../../../core/utils.js';
import { calcul } from '../outils.js';

const PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' };
function genComplementaire(rng, level) {
  const len = level === 1 ? 6 : level === 2 ? 8 : 10;
  const brin = Array.from({ length: len }, () => pick(rng, ['A', 'T', 'C', 'G'])).join('');
  const comp = [...brin].map((b) => PAIR[b]).join('');
  return {
    type: 'trous', notion: 'Complémentarité des bases', question: `Écris le brin complémentaire de ce brin d’ADN : ${brin}`, text: 'Brin complémentaire : ___', answers: [[comp]],
    hint: 'A s’associe toujours avec T, et C avec G.', explanation: `${brin} → ${comp} (A–T, T–A, C–G, G–C).`,
  };
}
function genChargaff(rng) {
  const a = randInt(rng, 15, 35);
  return calcul({ notion: 'Complémentarité des bases', question: `Dans un ADN double brin, les bases A représentent ${a} % des bases. Quel pourcentage représentent les bases G ?`, label: '% de G', value: 50 - a, unit: '%',
    hint: 'A = T et C = G ; donc A + G = 50 %.', explanation: `A = T = ${a} % ; C + G = 100 − ${2 * a} = ${100 - 2 * a} % ; donc G = ${50 - a} %.` });
}

export default {
  id: 'svt-genetique', subject: 'svt', subjectName: 'SVT', grade: '1re', track: 'specialite', prerequisites: ['svt-cellule'],
  domain: 'Génétique', title: 'ADN, réplication et mutations', emoji: '🧬', color: '#2c5fd6',
  summary: 'Structure de l’ADN (double hélice, nucléotides, complémentarité A–T / C–G), réplication semi-conservative, mitose, mutations (substitution, insertion, délétion), agents mutagènes et réparation.',
  lesson: {
    intro: 'L’**ADN** porte l’information génétique. Avant chaque division cellulaire, il est **copié** ; ces copies comportent parfois des **erreurs** : les mutations.',
    rules: [
      { title: 'La molécule d’ADN', text: 'L’ADN est une **double hélice** formée de deux brins de **nucléotides**. Chaque nucléotide porte une base : **A, T, C ou G**. Les bases sont **complémentaires** : **A avec T**, **C avec G**.', examples: ['Brin ATGC → brin complémentaire TACG.'] },
      { title: 'La réplication', text: 'Avant la mitose, pendant l’interphase, l’ADN est copié : chaque brin sert de **modèle** pour fabriquer un brin complémentaire. La réplication est **semi-conservative** : chaque nouvelle molécule garde un brin ancien.', examples: [] },
      { title: 'La mitose', text: 'La **mitose** répartit les chromosomes répliqués entre deux cellules filles **génétiquement identiques** à la cellule mère.', examples: [] },
      { title: 'Les mutations', text: 'Une **mutation** est une modification de la séquence d’ADN : **substitution** (une base remplacée), **insertion** ou **délétion** (base ajoutée ou retirée). Elles sont rares, aléatoires, et leur fréquence augmente avec des **agents mutagènes** (UV, certaines substances chimiques). La cellule dispose de systèmes de **réparation**.', examples: [] },
    ],
    pitfalls: ['A se lie à T (pas à C) ; C se lie à G.', 'La mitose donne des cellules identiques, contrairement à la méiose.', 'Une mutation n’est pas forcément néfaste : elle peut être neutre ou favorable.'],
    tip: 'Moyen mnémotechnique : « A-T(able), C-G(âteau) ».',
  },
  generators: [genComplementaire, genChargaff, ...bankGenerators({
    notion: 'ADN et mutations',
    qcm: [
      { q: 'Avec quelle base s’associe l’adénine (A) ?', a: 'la thymine (T)', d: ['la cytosine (C)', 'la guanine (G)', 'l’adénine (A)'], e: 'Complémentarité A–T et C–G.' },
      { q: 'Pourquoi dit-on que la réplication est semi-conservative ?', a: 'chaque nouvelle molécule contient un brin ancien et un brin nouveau', d: ['la moitié de l’ADN est détruite', 'elle ne copie que la moitié des gènes', 'elle a lieu une fois sur deux'], e: 'Chaque brin parental sert de modèle.', l: 2 },
      { q: 'Quand l’ADN est-il répliqué ?', a: 'pendant l’interphase, avant la mitose', d: ['pendant la mitose', 'après la mort de la cellule', 'jamais'], e: 'Chaque chromosome est dupliqué avant la division.' },
      { q: 'Une base remplacée par une autre est une…', a: 'substitution', d: ['délétion', 'insertion', 'réplication'], e: 'Insertion = base ajoutée ; délétion = base retirée.' },
      { q: 'Lequel est un agent mutagène ?', a: 'les rayons ultraviolets (UV)', d: ['l’eau', 'le dioxygène', 'le glucose'], e: 'Les UV peuvent endommager l’ADN des cellules de la peau.' },
    ],
    vf: [
      { s: 'Les deux cellules issues d’une mitose sont génétiquement identiques.', v: true, e: 'La mitose conserve l’information génétique.' },
      { s: 'Toutes les mutations sont néfastes.', v: false, e: 'Beaucoup sont neutres, certaines sont favorables.' },
      { s: 'Dans l’ADN, la quantité de A est égale à celle de T.', v: true, e: 'Conséquence de la complémentarité des bases.' },
      { s: 'La cellule ne peut jamais réparer son ADN.', v: false, e: 'Des systèmes de réparation corrigent la plupart des erreurs.' },
    ],
  })],
};
