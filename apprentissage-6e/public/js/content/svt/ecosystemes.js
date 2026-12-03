// SVT 3e – Écosystèmes et activités humaines.
import { bankGenerators } from '../bank.js';

export default {
  id: 'svt3-ecosystemes', subject: 'svt', subjectName: 'SVT', domain: 'Écosystèmes et environnement', grade: '3e',
  prerequisites: ['svt6-nutrition'],
  title: 'Écosystèmes et activités humaines', emoji: '🌳', color: '#27ae60',
  summary: 'Écosystème (biotope + biocénose), relations entre espèces, impacts humains, ressources renouvelables et développement durable.',
  lesson: {
    intro: 'Un **écosystème** = un **milieu de vie** (le **biotope** : sol, eau, climat) + les **êtres vivants** qui l’habitent (la **biocénose**), en interaction.',
    rules: [
      { title: 'Relations entre êtres vivants', text: '**Prédation** (l’un mange l’autre), **compétition** (pour la même ressource), **symbiose** (bénéfice mutuel, comme le lichen : champignon + algue), **parasitisme** (l’un vit aux dépens de l’autre).', examples: ['Les abeilles pollinisent les fleurs, qui les nourrissent : relation à bénéfice mutuel.'] },
      { title: 'Impacts humains', text: 'Les activités humaines modifient les écosystèmes : **déforestation**, **pollution**, **urbanisation**, **surpêche**, introduction d’**espèces invasives**. Cela réduit la **biodiversité**.', examples: ['Les pesticides peuvent tuer des insectes pollinisateurs.'] },
      { title: 'Ressources et développement durable', text: 'Une ressource **renouvelable** se reconstitue à l’échelle humaine (soleil, vent, bois géré), une ressource **non renouvelable** non (pétrole, charbon, gaz, minerais). Le **développement durable** répond aux besoins actuels sans compromettre ceux des générations futures.', examples: ['Trier ses déchets, limiter le gaspillage, préférer les transports doux.'] },
    ],
    pitfalls: [
      'Le pétrole met des millions d’années à se former : il n’est pas renouvelable.',
      'Une espèce invasive n’est pas forcément « méchante » : elle prolifère car elle n’a pas de prédateurs dans son nouveau milieu.',
    ],
    tip: 'Écosystème = biotope + biocénose.',
  },
  generators: bankGenerators({
    notion: 'Écosystèmes',
    hint: 'Pense aux relations entre espèces et à l’effet des activités humaines.',
    qcm: [
      { q: 'Un écosystème est formé…', a: 'd’un milieu de vie et des êtres vivants qui l’habitent', d: ['uniquement d’animaux', 'uniquement de plantes', 'uniquement du climat'], e: 'Biotope + biocénose.' },
      { q: 'Comment appelle-t-on l’ensemble des êtres vivants d’un écosystème ?', a: 'la biocénose', d: ['le biotope', 'la biosphère', 'le climat'], e: 'Le biotope est le milieu physique.', l: 2 },
      { q: 'Le lichen est une association bénéfique entre un champignon et une algue. C’est…', a: 'une symbiose', d: ['un parasitisme', 'une prédation', 'une compétition'], e: 'Les deux partenaires y gagnent.', l: 2 },
      { q: 'Laquelle de ces ressources est renouvelable ?', a: 'l’énergie solaire', d: ['le pétrole', 'le charbon', 'le gaz naturel'], e: 'Le soleil se renouvelle en permanence.' },
      { q: 'Laquelle de ces activités réduit la biodiversité ?', a: 'la déforestation', d: ['la création d’une réserve naturelle', 'la plantation de haies', 'le tri des déchets'], e: 'Détruire une forêt détruit l’habitat de nombreuses espèces.' },
      { q: 'Qu’est-ce que le développement durable ?', a: 'répondre aux besoins actuels sans compromettre ceux des générations futures', d: ['produire le plus possible', 'ne plus rien consommer', 'construire des routes durables'], e: 'Il concilie économie, société et environnement.' },
      { q: 'Pourquoi une espèce invasive prolifère-t-elle ?', a: 'elle n’a pas ou peu de prédateurs dans son nouveau milieu', d: ['elle est plus grosse', 'elle ne mange rien', 'elle vit dans l’eau'], e: 'Exemple : le frelon asiatique en France.', l: 3 },
    ],
    vf: [
      { s: 'Le pétrole est une ressource renouvelable.', v: false, e: 'Il met des millions d’années à se former.' },
      { s: 'Les abeilles jouent un rôle dans la reproduction de nombreuses plantes.', v: true, e: 'Elles transportent le pollen : c’est la pollinisation.' },
      { s: 'Deux espèces qui se nourrissent de la même ressource sont en compétition.', v: true, e: 'Elles se disputent la ressource.' },
      { s: 'Les activités humaines n’ont pas d’effet sur les écosystèmes.', v: false, e: 'Pollution, déforestation, urbanisation les modifient fortement.' },
    ],
    cat: [
      { label: 'les ressources NON RENOUVELABLES', members: ['pétrole', 'charbon', 'gaz naturel', 'uranium', 'minerai de fer'], others: ['vent', 'soleil', 'bois d’une forêt gérée', 'eau d’un barrage', 'marées'], e: 'Elles ne se reconstituent pas à l’échelle d’une vie humaine.', n: 'Ressources' },
    ],
  }),
};
