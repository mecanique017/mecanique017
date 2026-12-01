// Civisme – Bien communiquer avec les adultes et les camarades, gérer un conflit.
import { bankGenerators } from '../bank.js';
import { situation } from './situation.js';

export default {
  id: 'civ-relations',
  subject: 'civisme',
  subjectName: 'Civisme',
  domain: 'Relations et communication',
  grade: '4e',
  title: 'Bien vivre avec les autres',
  emoji: '🤝',
  color: '#8e44ad',
  summary: 'Politesse et respect avec les adultes, écoute et coopération entre camarades, exprimer un désaccord, gérer un conflit sans violence, la médiation.',
  lesson: {
    intro: 'Bien vivre ensemble, c’est savoir **communiquer** : avec les adultes comme avec les camarades. Le **respect** n’empêche pas d’avoir un avis différent.',
    rules: [
      { title: 'Avec les adultes', text: 'On utilise les **formules de politesse** (bonjour, merci, s’il vous plaît), on **vouvoie** les adultes de l’établissement, on **écoute** les consignes. Si on n’est pas d’accord, on le dit **calmement**, au bon moment, avec des **arguments**.', examples: ['« Excusez-moi, je n’ai pas compris la consigne, pouvez-vous la répéter ? »'] },
      { title: 'Avec les camarades', text: 'On **écoute** sans couper la parole, on **coopère** dans les travaux de groupe, on **partage** les tâches, on accepte que l’autre ait une **autre opinion**.', examples: [] },
      { title: 'Exprimer un désaccord', text: 'Parler en **« je »** plutôt qu’accuser : « **Je** suis contrarié quand… » plutôt que « **Tu** es nul ». On parle des **faits**, pas de la personne.', examples: ['« Je me sens mis de côté quand vous partez sans moi. »'] },
      { title: 'Gérer un conflit sans violence', text: '**Se calmer** d’abord, **écouter** l’autre, **chercher une solution** ensemble. Si on n’y arrive pas, on demande de l’aide : un adulte ou des **élèves médiateurs**. La violence, physique ou verbale, n’est **jamais** une solution.', examples: [] },
    ],
    pitfalls: [
      'Respecter un adulte ne veut pas dire tout accepter sans comprendre : on peut poser des questions poliment.',
      'Se taire quand on est blessé n’aide pas : on peut l’exprimer calmement.',
    ],
    tip: 'Message clair : « Quand tu… (fait), je me sens… (émotion), j’aimerais… (demande). »',
  },
  generators: bankGenerators({
    notion: 'Communication et conflits',
    hint: 'Calme, écoute, phrases en « je » et recherche d’une solution : c’est la clé.',
    qcm: [
      { q: 'Quelle phrase exprime un désaccord de façon respectueuse ?', a: '« Je ne suis pas d’accord, parce que… »', d: ['« Tu racontes n’importe quoi ! »', '« Tais-toi ! »', '« T’es nul. »'], e: 'On critique une idée avec des arguments, pas la personne.' },
      { q: 'Quelle est la première étape pour régler un conflit ?', a: 'se calmer', d: ['crier plus fort', 'se venger', 'en parler sur les réseaux'], e: 'On ne règle rien sous le coup de la colère.' },
      { q: 'Qui peut aider deux élèves en conflit à trouver une solution ?', a: 'un médiateur (adulte ou élève formé)', d: ['les élèves qui regardent la dispute', 'personne', 'celui qui crie le plus fort'], e: 'La médiation aide chacun à s’exprimer et à trouver un accord.' },
      { q: 'Avec les adultes de l’établissement, on utilise en général…', a: 'le vouvoiement et les formules de politesse', d: ['le tutoiement et les surnoms', 'des gros mots pour être naturel', 'le silence total'], e: 'Le vouvoiement montre le respect dû au rôle de chacun.' },
      { q: 'Dans un travail de groupe, coopérer c’est…', a: 'écouter, partager les tâches et aider les autres', d: ['tout faire seul', 'laisser les autres travailler', 'imposer ses idées'], e: 'La coopération fait réussir tout le groupe.' },
      situation({ c: 'Une professeure demande à Sami de changer de place. Sami trouve cela injuste.', q: 'Quelle réaction est la plus adaptée ?', a: 'changer de place, puis demander calmement des explications après le cours', d: ['refuser en haussant le ton', 'quitter la salle', 'répondre en se moquant'], e: 'On respecte la consigne, puis on peut en discuter au bon moment.' }),
      situation({ c: 'Pendant un travail de groupe, Chloé ne fait rien et laisse les autres travailler.', q: 'Que pouvez-vous lui dire ?', a: '« On aimerait que tu prennes une partie du travail : laquelle te plairait ? »', d: ['« T’es une feignante ! »', 'ne rien dire et râler dans son dos', 'l’exclure sans lui parler'], e: 'Un message clair et une proposition valent mieux que des reproches.' }),
      situation({ c: 'Tom et Noah se disputent pour un ballon et commencent à se pousser.', q: 'Toi, que fais-tu ?', a: 'je les invite à se calmer et je préviens un adulte si besoin', d: ['je les encourage', 'je filme', 'je prends parti en frappant aussi'], e: 'Éviter que le conflit s’aggrave et chercher de l’aide.' }),
      situation({ c: 'Un surveillant te demande ton carnet de liaison alors que tu es pressé.', q: 'Quelle réponse est correcte ?', a: '« Oui, voilà. Je suis un peu pressé, est-ce que je peux y aller ensuite ? »', d: ['« C’est pas votre problème. »', 'l’ignorer et partir', '« Vous me saoulez. »'], e: 'Politesse et explication calme règlent la plupart des situations.' }),
    ],
    vf: [
      { s: 'Respecter quelqu’un empêche d’avoir un avis différent du sien.', v: false, e: 'On peut être en désaccord tout en restant respectueux.' },
      { s: 'Parler en « je » aide à exprimer ce qu’on ressent sans accuser.', v: true, e: 'Le message en « je » évite l’escalade.' },
      { s: 'La violence verbale (insultes) n’est pas grave tant qu’on ne frappe pas.', v: false, e: 'Les insultes blessent et sont, elles aussi, sanctionnées.' },
      { s: 'Demander de l’aide à un médiateur est un signe de maturité.', v: true, e: 'Savoir demander de l’aide permet de régler les conflits sans violence.' },
      { s: 'Couper la parole montre qu’on a de meilleurs arguments.', v: false, e: 'Écouter jusqu’au bout est une marque de respect.' },
    ],
    ordre: [
      { q: 'Remets les étapes de la résolution d’un conflit dans l’ordre.', items: ['se calmer', 'écouter l’autre sans l’interrompre', 'dire ce que l’on ressent avec des phrases en « je »', 'chercher une solution ensemble', 'demander l’aide d’un médiateur si on n’y arrive pas'], e: 'Calme, écoute, expression, solution, puis aide extérieure si nécessaire.', n: 'Gérer un conflit' },
    ],
    cat: [
      { label: 'toutes les attitudes RESPECTUEUSES', members: ['dire bonjour et merci', 'écouter sans couper la parole', 'proposer son aide', 'reconnaître ses torts'], others: ['lever les yeux au ciel quand quelqu’un parle', 'imiter quelqu’un pour le ridiculiser', 'claquer la porte', 'répondre sur un ton agressif'], e: 'Le respect se voit dans les mots et dans les gestes.', n: 'Attitudes' },
    ],
  }),
};
