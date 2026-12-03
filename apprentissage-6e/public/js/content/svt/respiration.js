// SVT 5e – Respiration, circulation et activité physique.
import { bankGenerators } from '../bank.js';

export default {
  id: 'svt5-respiration', subject: 'svt', subjectName: 'SVT', domain: 'Le corps humain et la santé', grade: '5e',
  title: 'Respiration et circulation', emoji: '🫁', color: '#27ae60',
  summary: 'Échanges gazeux dans les poumons, rôle du sang et du cœur, effet de l’effort, dangers du tabac.',
  lesson: {
    intro: 'Nos **muscles** et nos **organes** ont besoin de **dioxygène** et de **nutriments** pour produire de l’énergie. La **respiration** et la **circulation sanguine** les leur apportent.',
    rules: [
      { title: 'Les poumons', text: 'L’air inspiré arrive dans les **alvéoles pulmonaires**. Là, le **dioxygène** passe de l’air dans le **sang**, et le **dioxyde de carbone** passe du sang dans l’air, qui est ensuite **expiré**.', examples: ['L’air expiré contient moins de dioxygène et plus de dioxyde de carbone que l’air inspiré.'] },
      { title: 'Le cœur et le sang', text: 'Le **cœur** est un **muscle** qui pompe le sang dans les **vaisseaux sanguins** (artères, veines, capillaires). Le sang transporte le dioxygène et les nutriments vers les organes, et en rapporte les **déchets** (dont le CO₂).', examples: ['Le cœur a deux moitiés, gauche et droite, qui ne communiquent pas.'] },
      { title: 'Pendant l’effort', text: 'Les muscles consomment plus de dioxygène : le **rythme respiratoire** et le **rythme cardiaque** **augmentent**. L’entraînement régulier améliore les capacités.', examples: ['Le pouls se prend au poignet ou au cou.'] },
      { title: 'Santé', text: 'Le **tabac** abîme les alvéoles et les vaisseaux ; il augmente fortement le risque de cancer et de maladies cardiaques.', examples: ['Le monoxyde de carbone de la fumée prend la place du dioxygène dans le sang.'] },
    ],
    pitfalls: [
      'On n’expire pas « que » du CO₂ : l’air expiré contient encore du dioxygène, mais moins.',
      'Le sang n’est pas bleu dans les veines : il est rouge foncé.',
    ],
    tip: 'Poumons = échanges ; cœur = pompe ; sang = transporteur.',
  },
  generators: bankGenerators({
    notion: 'Respiration et circulation',
    hint: 'Suis le trajet du dioxygène : air → poumons → sang → muscles.',
    qcm: [
      { q: 'Où ont lieu les échanges de gaz entre l’air et le sang ?', a: 'dans les alvéoles pulmonaires', d: ['dans l’estomac', 'dans le cœur', 'dans la trachée'], e: 'Les alvéoles ont une paroi très fine entourée de capillaires.' },
      { q: 'Quel gaz passe de l’air vers le sang dans les poumons ?', a: 'le dioxygène', d: ['le dioxyde de carbone', 'le diazote', 'la vapeur d’eau'], e: 'Le dioxygène est ensuite transporté vers les organes.' },
      { q: 'Quel gaz est rejeté par le sang dans les poumons ?', a: 'le dioxyde de carbone', d: ['le dioxygène', 'l’hélium', 'le monoxyde de carbone'], e: 'C’est un déchet produit par les organes.' },
      { q: 'Quel organe pompe le sang ?', a: 'le cœur', d: ['les poumons', 'le foie', 'les reins'], e: 'Le cœur est un muscle creux.' },
      { q: 'Pendant un effort, que fait le rythme cardiaque ?', a: 'il augmente', d: ['il diminue', 'il s’arrête', 'il ne change pas'], e: 'Les muscles ont besoin de plus de dioxygène et de nutriments.' },
      { q: 'Quels vaisseaux partent du cœur vers les organes ?', a: 'les artères', d: ['les veines', 'les nerfs', 'les tendons'], e: 'Les veines ramènent le sang vers le cœur.', l: 2 },
      { q: 'Quel est l’effet du tabac sur les poumons ?', a: 'il abîme les alvéoles et favorise des maladies graves', d: ['il les nettoie', 'il les rend plus grands', 'aucun effet'], e: 'Le tabac est la première cause évitable de cancer.', l: 2 },
      { q: 'Que transporte le sang vers les muscles ?', a: 'du dioxygène et des nutriments', d: ['du dioxyde de carbone uniquement', 'de l’air', 'de la nourriture non digérée'], e: 'Les muscles s’en servent pour produire de l’énergie.' },
    ],
    vf: [
      { s: 'L’air expiré contient encore du dioxygène.', v: true, e: 'Il en contient moins que l’air inspiré (environ 16 % contre 21 %).' },
      { s: 'Pendant l’effort, on respire plus vite.', v: true, e: 'Les muscles ont besoin de plus de dioxygène.' },
      { s: 'Le cœur est un os.', v: false, e: 'C’est un muscle.' },
      { s: 'Le sang est bleu dans les veines.', v: false, e: 'Il est rouge foncé ; c’est la peau qui donne cette couleur aux veines.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre le trajet du dioxygène.', items: ['air inspiré', 'trachée', 'alvéoles pulmonaires', 'sang', 'muscles'], e: 'Le dioxygène passe des alvéoles dans le sang, qui l’apporte aux muscles.', n: 'Respiration' },
    ],
    cat: [
      { label: 'les organes de l’appareil RESPIRATOIRE', members: ['poumons', 'trachée', 'bronches', 'alvéoles'], others: ['cœur', 'estomac', 'foie', 'intestin'], e: 'L’appareil respiratoire conduit l’air jusqu’aux alvéoles.', n: 'Organes' },
    ],
  }),
};
