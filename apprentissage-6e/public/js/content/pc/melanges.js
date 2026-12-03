// Physique-chimie 6e – Mélanges, solutions et séparation.
import { bankGenerators } from '../bank.js';

export default {
  id: 'pc6-melanges', subject: 'physique-chimie', subjectName: 'Physique-chimie', domain: 'Constitution de la matière', grade: '6e',
  prerequisites: ['sci-matiere'],
  title: 'Mélanges et solutions', emoji: '🧪', color: '#8e44ad',
  summary: 'Mélange homogène ou hétérogène, dissolution, solution saturée, décantation, filtration et distillation.',
  lesson: {
    intro: 'Dans la nature, la matière se présente presque toujours sous forme de **mélanges**. On peut les reconnaître et les **séparer**.',
    rules: [
      { title: 'Homogène ou hétérogène', text: 'Un mélange est **homogène** quand on ne distingue **qu’une seule phase** à l’œil nu (eau sucrée, air). Il est **hétérogène** quand on distingue **plusieurs constituants** (eau boueuse, eau + huile).', examples: ['L’eau et l’huile ne se mélangent pas : on dit qu’elles sont non miscibles.'] },
      { title: 'La dissolution', text: 'Quand le sucre « disparaît » dans l’eau, il se **dissout** : le sucre est le **soluté**, l’eau le **solvant**, le mélange obtenu une **solution**. Au-delà d’une certaine quantité, le soluté ne se dissout plus : la solution est **saturée**.', examples: ['La masse se conserve : 200 g d’eau + 10 g de sel donnent 210 g d’eau salée.'] },
      { title: 'Séparer un mélange', text: 'La **décantation** laisse les particules lourdes tomber au fond. La **filtration** retient les particules solides dans un filtre : le liquide recueilli est le **filtrat**. La **distillation** sépare les constituants d’un mélange homogène grâce à leurs températures d’ébullition.', examples: ['Une eau filtrée et limpide n’est pas forcément potable : elle peut contenir des microbes ou des substances dissoutes.'] },
    ],
    pitfalls: [
      'Un sucre dissous n’a pas disparu : sa masse est toujours là, dans la solution.',
      'La filtration ne retire pas ce qui est dissous (le sel reste dans l’eau filtrée).',
    ],
    tip: 'Vois-tu plusieurs choses à l’œil nu ? Oui → hétérogène. Non → homogène.',
  },
  generators: bankGenerators({
    notion: 'Mélanges',
    hint: 'Regarde : distingue-t-on plusieurs constituants à l’œil nu ?',
    qcm: [
      { q: 'L’eau boueuse est un mélange…', a: 'hétérogène', d: ['homogène', 'pur', 'saturé'], e: 'On distingue à l’œil nu des particules de terre dans l’eau.' },
      { q: 'L’eau sucrée (sucre bien dissous) est un mélange…', a: 'homogène', d: ['hétérogène', 'impossible', 'gazeux'], e: 'On ne distingue qu’une seule phase.' },
      { q: 'Dans l’eau salée, le sel est…', a: 'le soluté', d: ['le solvant', 'le filtrat', 'le précipité'], e: 'Le soluté est l’espèce qui se dissout ; le solvant (l’eau) le dissout.' },
      { q: 'Dans l’eau salée, l’eau est…', a: 'le solvant', d: ['le soluté', 'le résidu', 'un mélange hétérogène'], e: 'Le solvant est le liquide qui dissout le soluté.' },
      { q: 'On dissout 15 g de sel dans 200 g d’eau. Quelle est la masse de la solution ?', a: '215 g', d: ['200 g', '185 g', '15 g'], e: 'La masse se conserve lors d’une dissolution : 200 + 15 = 215 g.', l: 2 },
      { q: 'Quelle technique retient les particules solides d’un mélange grâce à un papier ?', a: 'la filtration', d: ['la décantation', 'la distillation', 'la dissolution'], e: 'Le filtre retient le solide ; le liquide qui passe s’appelle le filtrat.' },
      { q: 'Laisser reposer un mélange pour que les particules lourdes tombent au fond, c’est…', a: 'la décantation', d: ['la filtration', 'l’évaporation', 'la fusion'], e: 'Les particules plus denses se déposent au fond du récipient.' },
      { q: 'Comment appelle-t-on une solution dans laquelle le soluté ne peut plus se dissoudre ?', a: 'une solution saturée', d: ['une solution diluée', 'un mélange pur', 'un filtrat'], e: 'Au-delà de la saturation, le soluté en excès reste visible au fond.', l: 2 },
      { q: 'Quelle technique permet de récupérer l’eau pure d’une eau salée ?', a: 'la distillation', d: ['la filtration', 'la décantation', 'le tamisage'], e: 'On chauffe : l’eau s’évapore puis se condense, le sel reste.', l: 2 },
      { q: 'Deux liquides qui ne se mélangent pas sont dits…', a: 'non miscibles', d: ['miscibles', 'saturés', 'solubles'], e: 'L’eau et l’huile sont non miscibles : l’huile reste au-dessus.', l: 2 },
    ],
    vf: [
      { s: 'Quand le sucre se dissout dans l’eau, il disparaît : la masse diminue.', v: false, e: 'Le sucre est toujours présent : la masse totale se conserve.' },
      { s: 'Une eau limpide après filtration est forcément potable.', v: false, e: 'Elle peut contenir des microbes ou des substances dissoutes invisibles.' },
      { s: 'L’air est un mélange de gaz.', v: true, e: 'L’air contient environ 78 % de diazote et 21 % de dioxygène.' },
      { s: 'La filtration permet de retirer le sel dissous dans l’eau.', v: false, e: 'Le sel dissous traverse le filtre ; il faut une distillation ou une évaporation.' },
      { s: 'L’eau et l’huile forment un mélange hétérogène.', v: true, e: 'On distingue deux couches : ce sont deux phases.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre les étapes pour rendre claire une eau boueuse.', items: ['laisser reposer (décantation)', 'verser doucement le liquide du dessus', 'filtrer le liquide', 'recueillir le filtrat limpide'], e: 'Décanter d’abord, puis filtrer : le filtre se bouche moins vite.', n: 'Séparer un mélange' },
    ],
    cat: [
      { label: 'les mélanges HÉTÉROGÈNES', members: ['eau boueuse', 'eau et huile', 'jus d’orange avec pulpe', 'sable et eau'], others: ['eau sucrée', 'eau salée', 'air', 'sirop dilué'], e: 'Dans un mélange hétérogène, on distingue plusieurs constituants à l’œil nu.', n: 'Mélanges' },
    ],
  }),
};
