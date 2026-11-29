// ⚽ Sciences : le corps du footballeur (mouvement, effort, alimentation, sommeil).
import { bankGenerators } from '../bank.js';

export default {
  id: 'foot-sciences',
  subject: 'foot',
  subjectName: 'Sciences et technologie',
  domain: 'Sciences du sport',
  title: 'Le corps du footballeur',
  emoji: '🏃',
  color: '#43a047',
  summary: 'Sciences du sport : muscles, os et articulations (mouvement), effort (rythme cardiaque, respiration), alimentation et hydratation du sportif, sommeil, échauffement.',
  lesson: {
    intro: 'Pour courir, sauter et frapper le ballon, le corps du footballeur met en jeu ses **muscles**, ses **os**, son **cœur** et ses **poumons**. Et il a besoin de **carburant** !',
    rules: [
      { title: 'Le mouvement', text: 'Les **muscles** sont attachés aux **os** par des **tendons**. En se **contractant**, un muscle tire sur l’os et fait bouger une **articulation** (genou, cheville…).', examples: ['Pour plier la jambe, des muscles de la cuisse se contractent.'] },
      { title: 'L’effort', text: 'Pendant l’effort, les muscles ont besoin de plus de **dioxygène** et de **nutriments** : le **cœur bat plus vite** et on **respire plus vite**.', examples: [] },
      { title: 'Le carburant', text: 'Les **féculents** (pâtes, riz, pain) donnent de l’**énergie**. Il faut aussi **boire de l’eau** régulièrement, surtout quand on transpire.', examples: [] },
      { title: 'Récupérer', text: 'L’**échauffement** prépare le corps et limite les blessures. Le **sommeil** permet de récupérer et de grandir.', examples: [] },
    ],
    pitfalls: [
      'Les boissons très sucrées ne remplacent pas l’eau.',
      'Un muscle ne peut que tirer, jamais pousser : il faut deux muscles opposés pour plier et tendre.',
    ],
    tip: 'Prends ton pouls au repos, puis après 30 secondes de course sur place : compare !',
  },
  generators: bankGenerators({
    notion: 'Sport et santé',
    hint: 'Pense à ce qui se passe dans ton corps quand tu cours pendant un match.',
    qcm: [
      { q: 'Qu’est-ce qui fait bouger les os quand on frappe le ballon ?', a: 'les muscles qui se contractent', d: ['la peau', 'le sang', 'les cheveux'], e: 'Les muscles, attachés aux os par des tendons, se contractent et font bouger les articulations.' },
      { q: 'Comment s’appelle la zone où deux os se rejoignent et peuvent bouger (genou, cheville) ?', a: 'une articulation', d: ['un tendon', 'un muscle', 'un poumon'], e: 'Genou, cheville, hanche, coude sont des articulations.' },
      { q: 'Que fait le cœur pendant un sprint ?', a: 'il bat plus vite', d: ['il s’arrête', 'il bat moins vite', 'il ne change pas'], e: 'Le cœur accélère pour apporter plus de sang (dioxygène et nutriments) aux muscles.' },
      { q: 'Pourquoi respire-t-on plus vite pendant l’effort ?', a: 'les muscles ont besoin de plus de dioxygène', d: ['pour refroidir le ballon', 'parce que l’air est plus léger', 'pour digérer plus vite'], e: 'Les muscles qui travaillent consomment davantage de dioxygène.', l: 2 },
      { q: 'Quels aliments donnent surtout de l’énergie avant un match ?', a: 'les féculents (pâtes, riz, pain)', d: ['les bonbons uniquement', 'les sodas', 'rien, il vaut mieux jeûner'], e: 'Les féculents fournissent une énergie qui dure.' },
      { q: 'Que faut-il boire pendant et après un match ?', a: 'de l’eau', d: ['du soda', 'rien du tout', 'du sirop pur'], e: 'Quand on transpire, on perd de l’eau : il faut boire de l’eau régulièrement.' },
      { q: 'À quoi sert l’échauffement avant le match ?', a: 'à préparer le corps et limiter les blessures', d: ['à se fatiguer avant le match', 'à faire peur aux adversaires', 'à rien du tout'], e: 'L’échauffement réchauffe les muscles et les articulations.' },
      { q: 'Qu’est-ce qui relie un muscle à un os ?', a: 'un tendon', d: ['une articulation', 'une veine', 'un nerf'], e: 'Le tendon d’Achille, par exemple, relie le mollet au talon.', l: 2 },
    ],
    vf: [
      { s: 'Pendant l’effort, le cœur bat plus vite.', v: true, e: 'Le cœur accélère pour apporter plus de dioxygène aux muscles.' },
      { s: 'Un muscle peut pousser un os.', v: false, e: 'Un muscle ne peut que tirer en se contractant ; deux muscles opposés permettent de plier et de tendre.' },
      { s: 'Le sommeil aide le corps à récupérer après un match.', v: true, e: 'Pendant le sommeil, le corps récupère et grandit.' },
      { s: 'Les sodas remplacent très bien l’eau pendant le sport.', v: false, e: 'Les sodas contiennent beaucoup de sucre ; l’eau est la meilleure boisson pendant l’effort.' },
      { s: 'Le genou est une articulation.', v: true, e: 'Le genou relie le fémur et le tibia et permet de plier la jambe.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre une bonne journée de match.', items: ['bien dormir la veille', 'manger des féculents au repas', 's’échauffer', 'jouer le match en buvant de l’eau', 's’étirer et récupérer'], e: 'Sommeil → repas → échauffement → match (hydratation) → récupération.' },
    ],
    cat: [
      { label: 'tous les aliments riches en féculents', members: ['les pâtes', 'le riz', 'le pain', 'les pommes de terre', 'la semoule'], others: ['le poisson', 'le yaourt', 'la pomme', 'les haricots verts', 'le fromage'], e: 'Les féculents apportent l’énergie qui dure.' },
    ],
  }),
};
