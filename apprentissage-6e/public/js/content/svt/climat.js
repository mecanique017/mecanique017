// SVT Terminale – Climat, effet de serre et changement climatique.
import { bankGenerators } from '../bank.js';

export default {
  id: 'svttle-climat', subject: 'svt', subjectName: 'SVT', domain: 'Enjeux planétaires contemporains', grade: 'Tle',
  prerequisites: ['svt3-ecosystemes'],
  title: 'Climat et effet de serre', emoji: '🌡️', color: '#27ae60',
  summary: 'Météo et climat, effet de serre, gaz à effet de serre, indices des climats passés, réchauffement actuel et solutions.',
  lesson: {
    intro: 'La **météo** décrit le temps qu’il fait sur quelques jours ; le **climat** est la moyenne des conditions sur au moins **30 ans**.',
    rules: [
      { title: 'L’effet de serre', text: 'La Terre reçoit l’énergie du Soleil et réémet un rayonnement **infrarouge**. Certains gaz (**vapeur d’eau**, **CO₂**, **méthane CH₄**…) en retiennent une partie : c’est l’**effet de serre naturel**, sans lequel la température moyenne serait d’environ **−18 °C** au lieu de **+15 °C**.', examples: ['Le problème actuel vient du renforcement de cet effet par les activités humaines.'] },
      { title: 'Les climats du passé', text: 'Les **carottes de glace** (bulles d’air piégées, rapport isotopique de l’oxygène), les **pollens** fossiles et les **sédiments** permettent de reconstituer les climats passés, avec des alternances **glaciaires** et **interglaciaires**.', examples: ['Il y a 20 000 ans, une grande partie de l’Europe du Nord était couverte de glace.'] },
      { title: 'Le réchauffement actuel', text: 'Depuis la révolution industrielle, la **combustion des énergies fossiles** et la **déforestation** augmentent la concentration en CO₂ (environ 280 ppm vers 1850, plus de 420 ppm aujourd’hui). La température moyenne a augmenté d’environ **1,2 °C**. Conséquences : fonte des glaces, **montée du niveau des mers**, événements extrêmes plus fréquents.', examples: ['Les rapports du GIEC synthétisent les connaissances scientifiques sur le climat.'] },
    ],
    pitfalls: [
      'Une journée froide ne contredit pas le réchauffement : la météo n’est pas le climat.',
      'L’effet de serre est naturel et vital ; c’est son renforcement rapide qui pose problème.',
    ],
    tip: 'Atténuation = réduire les émissions ; adaptation = se préparer aux conséquences.',
  },
  generators: bankGenerators({
    notion: 'Climat',
    hint: 'Distingue météo (quelques jours) et climat (au moins 30 ans).',
    qcm: [
      { q: 'Sur quelle durée minimale définit-on un climat ?', a: 'environ 30 ans', d: ['une semaine', 'un an', '5 ans'], e: 'Le climat est une moyenne sur au moins 30 ans.' },
      { q: 'Sans effet de serre naturel, la température moyenne de la Terre serait d’environ…', a: '−18 °C', d: ['+15 °C', '+40 °C', '0 °C exactement'], e: 'L’effet de serre naturel la porte à environ +15 °C.', l: 2 },
      { q: 'Lequel de ces gaz est un gaz à effet de serre ?', a: 'le méthane', d: ['le diazote', 'le dioxygène', 'l’argon'], e: 'CO₂, CH₄, vapeur d’eau et N₂O sont des gaz à effet de serre.' },
      { q: 'Quelle est la principale cause du réchauffement climatique actuel ?', a: 'les émissions de gaz à effet de serre liées aux activités humaines', d: ['les éruptions volcaniques', 'les variations de la Lune', 'les marées'], e: 'Surtout la combustion du charbon, du pétrole et du gaz.' },
      { q: 'Quels indices permettent de reconstituer les climats passés ?', a: 'les carottes de glace, les pollens fossiles, les sédiments', d: ['les bulletins météo du Moyen Âge uniquement', 'les satellites actuels', 'les marées'], e: 'L’air piégé dans la glace renseigne sur l’atmosphère passée.', l: 2 },
      { q: 'Quelle est une conséquence du réchauffement climatique ?', a: 'la montée du niveau des mers', d: ['la baisse du niveau des mers', 'l’arrêt des saisons', 'la disparition du vent'], e: 'Fonte des glaciers et dilatation de l’eau qui se réchauffe.' },
      { q: 'Quel organisme international synthétise les connaissances scientifiques sur le climat ?', a: 'le GIEC', d: ['l’OMS', 'l’UNESCO', 'l’OTAN'], e: 'Groupe d’experts intergouvernemental sur l’évolution du climat.', l: 2 },
      { q: 'Réduire ses émissions de gaz à effet de serre, c’est…', a: 'de l’atténuation', d: ['de l’adaptation', 'de la météo', 'de la subduction'], e: 'L’adaptation consiste à se préparer aux effets du changement.', l: 3 },
    ],
    vf: [
      { s: 'L’effet de serre est un phénomène entièrement causé par l’Homme.', v: false, e: 'Il est naturel ; l’Homme le renforce.' },
      { s: 'La concentration en CO₂ de l’atmosphère a augmenté depuis 1850.', v: true, e: 'D’environ 280 ppm à plus de 420 ppm.' },
      { s: 'Un hiver froid prouve que le climat ne se réchauffe pas.', v: false, e: 'La météo d’un jour ne décrit pas le climat sur 30 ans.' },
      { s: 'La Terre a connu des périodes glaciaires dans le passé.', v: true, e: 'Glaciaires et interglaciaires alternent.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre la chaîne de l’effet de serre renforcé.', items: ['combustion des énergies fossiles', 'hausse du CO₂ dans l’atmosphère', 'plus de rayonnement infrarouge retenu', 'hausse de la température moyenne'], e: 'Plus de gaz à effet de serre → plus de chaleur retenue.', n: 'Effet de serre' },
    ],
    cat: [
      { label: 'les GAZ À EFFET DE SERRE', members: ['dioxyde de carbone', 'méthane', 'vapeur d’eau', 'protoxyde d’azote'], others: ['diazote', 'dioxygène', 'argon', 'hélium'], e: 'Ils absorbent une partie du rayonnement infrarouge émis par la Terre.', n: 'Effet de serre' },
    ],
  }),
};
