// Civisme – Le harcèlement : comprendre, réagir, alerter.
import { bankGenerators } from '../bank.js';
import { situation } from './situation.js';

export default {
  id: 'civ-harcelement',
  subject: 'civisme',
  subjectName: 'Civisme',
  domain: 'Respect et diversité',
  grade: '5e',
  title: 'Non au harcèlement',
  emoji: '🛑',
  color: '#c0392b',
  summary: 'Reconnaître le harcèlement (violences répétées, isolement), le rôle des témoins, les bons réflexes, à qui parler, le 3018 et le 119.',
  lesson: {
    intro: 'Le **harcèlement**, ce sont des moqueries, insultes, bousculades, rumeurs ou mises à l’écart **répétées**, contre une personne qui **n’arrive pas à se défendre**. Il fait **beaucoup souffrir**. C’est **interdit par la loi**, y compris à l’école et sur Internet.',
    rules: [
      { title: 'Reconnaître le harcèlement', text: 'Trois signes : la **répétition** (ça dure), la **volonté de nuire** et un **déséquilibre** (un groupe contre une personne, ou quelqu’un qui a peur). Il peut se poursuivre **en ligne** (cyberharcèlement).', examples: ['Exclure chaque jour quelqu’un de la table de la cantine, c’est déjà une forme de harcèlement.'] },
      { title: 'Le rôle des témoins', text: 'Le harcèlement continue souvent parce que les **témoins** rient ou se taisent. Un témoin peut tout changer : **ne pas participer**, **soutenir** la victime, **alerter** un adulte.', examples: [] },
      { title: 'Les bons réflexes', text: 'Victime ou témoin : **en parler** à un adulte de confiance (parents, professeur, CPE, infirmier·ère). En ligne : **ne pas répondre**, **faire des captures d’écran**, **bloquer** et **signaler**. Le **3018** est un numéro **gratuit et confidentiel** contre le harcèlement et le cyberharcèlement. En cas de danger pour un enfant : le **119**.', examples: ['Parler n’est pas « balancer » : c’est protéger quelqu’un.'] },
    ],
    pitfalls: [
      'Ce n’est jamais la faute de la victime.',
      'Dénoncer une injustice à un adulte n’est pas « rapporter » : c’est protéger.',
    ],
    tip: 'Retiens : « Je ne ris pas, je soutiens, j’alerte. »',
  },
  generators: bankGenerators({
    notion: 'Harcèlement',
    hint: 'Pense aux trois signes du harcèlement (répétition, volonté de nuire, déséquilibre) et aux bons réflexes : parler à un adulte, 3018.',
    qcm: [
      { q: 'Qu’est-ce qui caractérise le harcèlement ?', a: 'des violences répétées contre une personne qui ne peut pas se défendre', d: ['une dispute unique entre deux amis', 'un désaccord en classe', 'une mauvaise note'], e: 'La répétition et le déséquilibre sont au cœur du harcèlement.' },
      { q: 'Quel numéro gratuit peut-on appeler contre le harcèlement et le cyberharcèlement ?', a: 'le 3018', d: ['le 15', 'le 18', 'le 112'], e: 'Le 3018 est gratuit, anonyme et confidentiel.' },
      { q: 'Quel numéro appeler si un enfant est en danger ?', a: 'le 119', d: ['le 3615', 'le 17 seulement pour les adultes', 'aucun'], e: 'Le 119 (Allô Enfance en danger) répond 24 h/24.', l: 2 },
      { q: 'Un témoin de harcèlement devrait…', a: 'soutenir la victime et alerter un adulte', d: ['rire pour ne pas être visé', 'filmer la scène', 'ne rien dire'], e: 'Le témoin peut faire cesser le harcèlement.' },
      { q: 'En cas de cyberharcèlement, il faut…', a: 'ne pas répondre, faire des captures, bloquer et signaler', d: ['répondre par des insultes', 'supprimer toutes les preuves', 'se taire'], e: 'Garder des preuves aide les adultes à agir.' },
      situation({ c: 'Depuis la rentrée, Zoé est bousculée tous les jours dans le couloir par les mêmes élèves. Elle n’ose plus venir au collège.', q: 'Que vit Zoé ?', a: 'du harcèlement : elle doit en parler à un adulte', d: ['un simple jeu', 'une dispute normale', 'c’est de sa faute'], e: 'Des violences répétées qui font peur : c’est du harcèlement.' }),
      situation({ c: 'Ton ami Léo reçoit chaque soir des messages méchants d’un compte anonyme.', q: 'Quel conseil lui donnes-tu ?', a: 'ne pas répondre, garder des captures et en parler à un adulte ou au 3018', d: ['répondre encore plus méchamment', 'supprimer les messages et oublier', 'publier son numéro pour trouver le coupable'], e: 'Les preuves et l’aide d’un adulte permettent d’agir.' }),
      situation({ c: 'Une rumeur fausse circule sur Inès. Un camarade te demande de la transférer.', q: 'Que fais-tu ?', a: 'je refuse de la transférer et je préviens un adulte', d: ['je la transfère, tout le monde le fait', 'j’en rajoute', 'je la publie en story'], e: 'Partager une rumeur, c’est participer au harcèlement.' }),
      situation({ c: 'Ibrahim est souvent seul à la récréation. Certains élèves l’évitent exprès.', q: 'Quel geste simple peut aider ?', a: 'l’inviter à rejoindre son groupe', d: ['l’ignorer comme les autres', 'se moquer de sa solitude', 'parler de lui dans son dos'], e: 'L’isolement volontaire est une forme de harcèlement : inclure aide beaucoup.' }),
    ],
    vf: [
      { s: 'Le harcèlement est interdit par la loi, même entre élèves.', v: true, e: 'La loi punit le harcèlement scolaire depuis 2022.' },
      { s: 'Parler à un adulte d’un harcèlement, c’est « balancer ».', v: false, e: 'C’est protéger une personne en danger.' },
      { s: 'Le cyberharcèlement s’arrête quand on éteint son téléphone.', v: false, e: 'Il peut continuer et se propager : il faut en parler et signaler.' },
      { s: 'La victime de harcèlement n’est jamais responsable de ce qu’elle subit.', v: true, e: 'La responsabilité est celle des harceleurs.' },
      { s: 'Rire d’une moquerie répétée, c’est encourager le harceleur.', v: true, e: 'Le public donne du pouvoir au harceleur.' },
    ],
    ordre: [
      { q: 'Tu reçois des messages insultants en ligne. Remets les bons réflexes dans l’ordre.', items: ['je ne réponds pas', 'je fais des captures d’écran', 'je bloque et je signale le compte', 'j’en parle à un adulte ou j’appelle le 3018'], e: 'Ne pas répondre, garder des preuves, bloquer/signaler, demander de l’aide.', n: 'Réagir au cyberharcèlement' },
    ],
  }),
};
