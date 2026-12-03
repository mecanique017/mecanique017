// Physique-chimie 4e – Atomes, molécules et transformations chimiques.
import { bankGenerators } from '../bank.js';

export default {
  id: 'pc4-reactions', subject: 'physique-chimie', subjectName: 'Physique-chimie', domain: 'Constitution de la matière', grade: '4e',
  prerequisites: ['pc6-melanges'],
  title: 'Atomes, molécules et réactions', emoji: '⚛️', color: '#8e44ad',
  summary: 'Atomes et symboles, molécules et formules, transformation chimique, conservation des atomes et de la masse, combustions.',
  lesson: {
    intro: 'Toute la matière est faite d’**atomes**. Lors d’une **transformation chimique**, les atomes se **réarrangent** pour former de nouvelles espèces.',
    rules: [
      { title: 'Atomes et molécules', text: 'Chaque atome a un **symbole** : H (hydrogène), O (oxygène), C (carbone), N (azote). Une **molécule** est un assemblage d’atomes : l’eau **H₂O** (2 H et 1 O), le dioxyde de carbone **CO₂**, le dioxygène **O₂**.', examples: ['Dans CO₂, il y a 1 atome de carbone et 2 atomes d’oxygène.'] },
      { title: 'Transformation chimique', text: 'Des **réactifs** disparaissent et des **produits** apparaissent. Au cours d’une transformation chimique, les atomes se **conservent** : la **masse totale se conserve** (loi de Lavoisier).', examples: ['Combustion du carbone : carbone + dioxygène → dioxyde de carbone.'] },
      { title: 'Transformation physique', text: 'Un **changement d’état** (fusion, ébullition) ou une **dissolution** n’est pas une transformation chimique : les molécules restent les mêmes.', examples: ['La glace qui fond reste de l’eau (H₂O).'] },
      { title: 'Les combustions', text: 'Une combustion a besoin d’un **combustible**, d’un **comburant** (le **dioxygène**) et d’une **source de chaleur** : c’est le **triangle du feu**. La combustion du carbone produit du **CO₂**, qui **trouble l’eau de chaux**.', examples: ['Une combustion incomplète peut produire du monoxyde de carbone, un gaz toxique.'] },
    ],
    pitfalls: [
      '« Rien ne se perd, rien ne se crée, tout se transforme » : la masse des réactifs consommés est égale à la masse des produits formés.',
      'Fondre n’est pas brûler : la fusion est un changement d’état, pas une réaction chimique.',
    ],
    tip: 'Pour lire une formule : la lettre = l’atome, le petit chiffre = combien de fois.',
  },
  generators: bankGenerators({
    notion: 'Atomes et réactions',
    hint: 'Compte les atomes de chaque sorte, et demande-toi si de nouvelles espèces apparaissent.',
    qcm: [
      { q: 'Quelle est la formule de la molécule d’eau ?', a: 'H₂O', d: ['CO₂', 'O₂', 'HO₂'], e: 'Deux atomes d’hydrogène et un atome d’oxygène.' },
      { q: 'Combien d’atomes d’oxygène contient la molécule CO₂ ?', a: '2', d: ['1', '3', '0'], e: 'Le chiffre 2 après le O indique deux atomes d’oxygène.' },
      { q: 'Quel est le symbole de l’atome de carbone ?', a: 'C', d: ['Ca', 'Co', 'K'], e: 'Ca est le calcium, Co le cobalt, K le potassium.' },
      { q: 'Quel gaz est le comburant dans une combustion ?', a: 'le dioxygène', d: ['le diazote', 'le dioxyde de carbone', 'la vapeur d’eau'], e: 'Sans dioxygène, pas de combustion.' },
      { q: 'Quel gaz trouble l’eau de chaux ?', a: 'le dioxyde de carbone', d: ['le dioxygène', 'le diazote', 'le dihydrogène'], e: 'Ce test permet de détecter le CO₂.' },
      { q: 'Lors d’une transformation chimique, que deviennent les atomes ?', a: 'ils se conservent et se réarrangent', d: ['ils disparaissent', 'ils se multiplient', 'ils se transforment en énergie'], e: 'Les atomes ne sont ni créés ni détruits : ils changent d’assemblage.' },
      { q: '12 g de carbone brûlent avec 32 g de dioxygène. Quelle masse de CO₂ se forme ?', a: '44 g', d: ['12 g', '32 g', '20 g'], e: 'La masse se conserve : 12 + 32 = 44 g.', l: 2 },
      { q: 'Lequel de ces phénomènes est une transformation chimique ?', a: 'la combustion du bois', d: ['la fonte de la glace', 'la dissolution du sucre', 'l’évaporation de l’eau'], e: 'Le bois brûlé donne de nouvelles espèces (CO₂, eau, cendres).', l: 2 },
      { q: 'Comment appelle-t-on les espèces qui disparaissent lors d’une réaction ?', a: 'les réactifs', d: ['les produits', 'les solvants', 'les solutés'], e: 'Réactifs → produits.' },
      { q: 'Quels sont les trois éléments du triangle du feu ?', a: 'combustible, comburant, chaleur', d: ['eau, air, terre', 'bois, papier, carton', 'dioxygène, diazote, eau'], e: 'Supprimer l’un des trois éteint le feu.', l: 2 },
      { q: 'Quel gaz toxique peut produire une combustion incomplète (chauffage mal réglé) ?', a: 'le monoxyde de carbone', d: ['le dioxygène', 'la vapeur d’eau', 'le diazote'], e: 'Inodore et mortel : d’où l’importance d’aérer et d’entretenir les chaudières.', l: 3 },
    ],
    vf: [
      { s: 'La glace qui fond est une transformation chimique.', v: false, e: 'C’est un changement d’état : les molécules d’eau restent les mêmes.' },
      { s: 'Au cours d’une transformation chimique, la masse totale se conserve.', v: true, e: 'C’est la loi de conservation de la masse (Lavoisier).' },
      { s: 'La molécule de dioxygène s’écrit O₂.', v: true, e: 'Elle contient deux atomes d’oxygène.' },
      { s: 'On peut éteindre un feu en le privant de dioxygène.', v: true, e: 'C’est le principe de la couverture anti-feu ou de l’extincteur à CO₂.' },
      { s: 'Lors d’une combustion, des atomes disparaissent.', v: false, e: 'Les atomes se conservent : ils se retrouvent dans les produits.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre l’écriture du bilan de la combustion du carbone.', items: ['carbone', '+ dioxygène', '→', 'dioxyde de carbone'], sep: ' ', e: 'Réactifs à gauche de la flèche, produit à droite.', n: 'Bilan de réaction' },
    ],
    cat: [
      { label: 'les TRANSFORMATIONS CHIMIQUES', members: ['combustion du gaz', 'rouille du fer', 'cuisson d’un œuf', 'combustion d’une bougie'], others: ['fonte de la glace', 'ébullition de l’eau', 'dissolution du sel', 'découpage du papier'], e: 'Une transformation chimique produit de nouvelles espèces.', n: 'Transformations' },
    ],
  }),
};
