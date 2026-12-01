// Civisme – Respecter la diversité, refuser les moqueries et les discriminations.
import { bankGenerators } from '../bank.js';
import { situation } from './situation.js';

export default {
  id: 'civ-diversite',
  subject: 'civisme',
  subjectName: 'Civisme',
  domain: 'Respect et diversité',
  grade: '5e',
  title: 'Respecter les différences',
  emoji: '🌍',
  color: '#e67e22',
  summary: 'Différences et égalité, préjugés et stéréotypes, moquerie et humour, discriminations interdites par la loi, comment réagir et à qui en parler.',
  lesson: {
    intro: 'Nous sommes tous **différents** : apparence, origine, langue, religion, handicap, goûts, famille… Ces différences sont une **richesse**. Elles ne doivent jamais servir à **exclure** ou à **blesser**.',
    rules: [
      { title: 'Préjugé et stéréotype', text: 'Un **préjugé** est une opinion toute faite sur quelqu’un, **avant de le connaître**. Un **stéréotype** est une idée caricaturale appliquée à tout un groupe. Ils sont souvent **faux** et peuvent conduire à l’injustice.', examples: ['« Les filles sont nulles en maths » est un stéréotype : c’est faux.'] },
      { title: 'Humour ou moquerie ?', text: 'Une **blague** fait rire **tout le monde**, y compris la personne concernée. Une **moquerie** fait rire **aux dépens** de quelqu’un et le **blesse**. Si l’autre ne rit pas, ce n’est plus de l’humour.', examples: ['Imiter l’accent de quelqu’un pour faire rire la classe est une moquerie.'] },
      { title: 'La discrimination est interdite', text: 'Une **discrimination**, c’est traiter quelqu’un **plus mal** à cause de son origine, son sexe, son handicap, sa religion, son apparence physique, son lieu de résidence… C’est **interdit par la loi** et puni.', examples: ['Refuser quelqu’un dans une équipe à cause de sa couleur de peau est une discrimination.'] },
      { title: 'Réagir et en parler', text: 'Si tu es victime ou témoin : **ne reste pas seul**, ne réponds pas par la violence, **parle à un adulte de confiance** (professeur, CPE, infirmier·ère, parents). Le **Défenseur des droits** peut aussi être saisi pour les discriminations.', examples: [] },
    ],
    pitfalls: [
      '« C’était pour rire » n’excuse pas une moquerie qui blesse.',
      'Un stéréotype « positif » reste un stéréotype : il enferme les personnes dans une case.',
    ],
    tip: 'Avant de dire quelque chose sur quelqu’un, demande-toi : « Est-ce que j’aimerais qu’on dise ça de moi ? »',
  },
  generators: bankGenerators({
    notion: 'Respect de la diversité',
    hint: 'Une moquerie blesse ; une discrimination traite quelqu’un plus mal à cause de ce qu’il est. Les deux sont à refuser.',
    qcm: [
      { q: 'Qu’est-ce qu’un préjugé ?', a: 'une opinion toute faite sur quelqu’un avant de le connaître', d: ['une vérité scientifique', 'un compliment', 'une règle de l’école'], e: 'Le préjugé juge avant de connaître : il est souvent faux.' },
      { q: 'Qu’est-ce qu’une discrimination ?', a: 'traiter quelqu’un plus mal à cause de ce qu’il est (origine, sexe, handicap…)', d: ['avoir un avis différent', 'choisir son dessert', 'faire une erreur de calcul'], e: 'La discrimination est une inégalité de traitement interdite par la loi.' },
      { q: 'Quelle est la différence entre une blague et une moquerie ?', a: 'la moquerie blesse la personne visée, la blague fait rire tout le monde', d: ['il n’y en a aucune', 'la moquerie est toujours drôle', 'la blague est interdite'], e: 'Si la personne visée ne rit pas, ce n’est plus de l’humour.' },
      { q: 'La discrimination est…', a: 'interdite et punie par la loi', d: ['autorisée entre élèves', 'obligatoire dans le sport', 'un simple choix personnel'], e: 'Le Code pénal punit les discriminations.' },
      { q: 'À qui peut-on s’adresser au collège si l’on est victime de moqueries ?', a: 'à un adulte de confiance : professeur, CPE, infirmier·ère', d: ['à personne, il faut se taire', 'uniquement à la police', 'à l’élève qui se moque'], e: 'Les adultes de l’établissement sont là pour protéger les élèves.' },
      { q: 'Quelle autorité indépendante peut-on saisir en cas de discrimination ?', a: 'le Défenseur des droits', d: ['le Président de la République', 'le maire uniquement', 'le principal du collège voisin'], e: 'Le Défenseur des droits aide gratuitement les victimes de discrimination.', l: 2 },
      situation({ c: 'Maëlle porte des lunettes épaisses. Depuis une semaine, un groupe l’appelle par un surnom méchant.', q: 'Toi, témoin, que fais-tu ?', a: 'je soutiens Maëlle et j’en parle à un adulte', d: ['je ris avec le groupe pour ne pas être exclu', 'je trouve un surnom encore plus drôle', 'je ne dis rien, ça ne me regarde pas'], e: 'Le témoin a un rôle clé : soutenir la victime et alerter.' }),
      situation({ c: 'Lors d’un match en EPS, un élève refuse que Moussa joue dans son équipe « à cause de ses origines ».', q: 'Comment qualifier ce comportement ?', a: 'c’est une discrimination', d: ['c’est un choix tactique', 'c’est de l’humour', 'c’est normal en sport'], e: 'Exclure quelqu’un en raison de son origine est une discrimination.' }),
      situation({ c: 'Yanis est en fauteuil roulant. La sortie scolaire prévue a lieu dans un musée sans ascenseur.', q: 'Quelle attitude est juste ?', a: 'chercher ensemble une solution pour qu’il puisse venir', d: ['partir sans lui', 'lui dire que c’est de sa faute', 'annuler en le désignant responsable'], e: 'L’égalité, c’est aussi adapter pour que chacun puisse participer (accessibilité).', l: 2 }),
      situation({ c: 'Dans un groupe de discussion de la classe, quelqu’un publie un message raciste.', q: 'Que faut-il faire ?', a: 'ne pas partager, garder une preuve et prévenir un adulte', d: ['ajouter un emoji qui rit', 'le partager à d’autres groupes', 'répondre par des insultes'], e: 'Les propos racistes sont punis par la loi : on ne les relaie pas, on alerte.', l: 2 }),
    ],
    vf: [
      { s: 'Si tout le monde rit sauf la personne visée, c’est quand même de l’humour.', v: false, e: 'Si la personne visée ne rit pas, c’est une moquerie qui blesse.' },
      { s: 'Refuser quelqu’un à cause de son handicap est une discrimination.', v: true, e: 'Le handicap fait partie des critères protégés par la loi.' },
      { s: 'Un stéréotype est vrai pour toutes les personnes d’un groupe.', v: false, e: 'Un stéréotype généralise abusivement : il est faux pour beaucoup de personnes.' },
      { s: 'Le témoin d’une moquerie peut aider en soutenant la victime et en alertant un adulte.', v: true, e: 'Le rôle des témoins est essentiel pour faire cesser les moqueries.' },
      { s: 'Les différences entre les personnes sont une richesse pour un groupe.', v: true, e: 'Des points de vue et des talents différents rendent un groupe plus fort.' },
    ],
    ordre: [
      { q: 'Tu es témoin d’une moquerie répétée. Remets les bonnes réactions dans l’ordre.', items: ['je ne participe pas et je ne ris pas', 'je montre mon soutien à la victime', 'j’en parle à un adulte de confiance', 'je continue de l’entourer les jours suivants'], e: 'Ne pas participer, soutenir, alerter, accompagner : c’est la meilleure façon d’aider.', n: 'Réagir en témoin' },
    ],
    cat: [
      { label: 'toutes les situations de DISCRIMINATION', members: ['refuser un élève à cause de sa religion', 'exclure quelqu’un à cause de son handicap', 'payer moins une personne parce que c’est une femme', 'refuser un logement à cause du nom de famille'], others: ['choisir un camarade parce qu’il court vite', 'préférer le basket au football', 'avoir un avis différent', 'élire un délégué'], e: 'Une discrimination repose sur un critère interdit (origine, sexe, handicap, religion…), pas sur un choix lié à la situation.', n: 'Reconnaître une discrimination', l: 2 },
    ],
  }),
};
