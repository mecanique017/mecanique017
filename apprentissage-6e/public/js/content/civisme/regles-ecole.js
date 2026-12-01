// Civisme – Vivre ensemble au collège : règles collectives, règlement intérieur, respect des lieux.
import { bankGenerators } from '../bank.js';
import { situation } from './situation.js';

export default {
  id: 'civ-regles',
  subject: 'civisme',
  subjectName: 'Civisme',
  domain: 'Vivre ensemble',
  grade: '6e',
  title: 'Les règles de l’école',
  emoji: '🏫',
  color: '#16a085',
  summary: 'Pourquoi des règles ? Le règlement intérieur, droits et devoirs des élèves, respect des personnes, des locaux et du matériel, sanctions éducatives et réparation.',
  lesson: {
    intro: 'Au collège, des centaines de personnes vivent ensemble chaque jour. Les **règles** permettent à chacun d’**apprendre**, d’être **en sécurité** et d’être **respecté**.',
    rules: [
      { title: 'Le règlement intérieur', text: 'Chaque établissement a un **règlement intérieur**. Il fixe les **droits** et les **devoirs** de chacun : horaires, ponctualité, tenue, usage du téléphone, respect des personnes et des biens. Il est voté par le **conseil d’administration**, où siègent aussi des élèves et des parents.', examples: ['Il est remis en début d’année : on le lit, puis on le signe avec ses parents.'] },
      { title: 'Des droits et des devoirs', text: 'Les élèves ont des **droits** : être protégés, être écoutés, s’exprimer avec respect, élire des **délégués**. Ils ont aussi des **devoirs** : être présents et à l’heure, faire son travail, respecter les autres et les règles.', examples: ['Les délégués de classe représentent les élèves, par exemple au conseil de classe.'] },
      { title: 'Respecter les lieux et le matériel', text: 'Les salles, le CDI, la cantine et le matériel sont **partagés** et payés par la collectivité. Les abîmer pénalise **tout le monde**.', examples: ['Ranger sa place, ne pas écrire sur les tables, signaler un objet cassé.'] },
      { title: 'Sanction et réparation', text: 'Quand une règle n’est pas respectée, une **punition** ou une **sanction** peut être donnée. Elle doit être **proportionnée** et **éducative** : l’objectif est de comprendre son erreur et, si possible, de **réparer**.', examples: ['Nettoyer une table que l’on a taguée est une mesure de réparation.'] },
    ],
    pitfalls: [
      'Une règle n’est pas faite « contre » les élèves : elle protège tout le monde.',
      'Ne pas être d’accord avec une règle n’autorise pas à l’enfreindre : on peut en discuter, par exemple avec ses délégués.',
    ],
    tip: 'Une règle juste s’applique à tous, de la même manière.',
  },
  generators: bankGenerators({
    notion: 'Règles collectives',
    hint: 'Demande-toi : qu’est-ce qui permet à TOUT LE MONDE d’apprendre et d’être en sécurité ?',
    qcm: [
      { q: 'Quel document fixe les droits et les devoirs des élèves dans un collège ?', a: 'le règlement intérieur', d: ['le carnet de notes', 'l’emploi du temps', 'le bulletin scolaire'], e: 'Le règlement intérieur, voté par le conseil d’administration, s’applique à tous.' },
      { q: 'À quoi servent surtout les règles collectives à l’école ?', a: 'à permettre à chacun d’apprendre en sécurité et d’être respecté', d: ['à punir les élèves', 'à faire plaisir aux professeurs', 'à occuper les surveillants'], e: 'Les règles protègent chacun et rendent la vie en commun possible.' },
      { q: 'Qui représente les élèves d’une classe, notamment au conseil de classe ?', a: 'les délégués de classe', d: ['le principal', 'les parents seulement', 'le meilleur élève'], e: 'Les délégués sont élus par les élèves de la classe.' },
      { q: 'Une sanction scolaire doit être…', a: 'proportionnée et éducative', d: ['la plus sévère possible', 'décidée par les autres élèves', 'secrète'], e: 'Elle doit être adaptée à la faute et aider l’élève à comprendre et réparer.', l: 2 },
      { q: 'Pourquoi faut-il prendre soin du matériel et des locaux ?', a: 'parce qu’ils sont partagés par tous', d: ['parce qu’ils appartiennent aux professeurs', 'pour éviter les devoirs', 'ce n’est pas nécessaire'], e: 'Abîmer un bien commun pénalise tous ceux qui l’utilisent.' },
      situation({ c: 'En sortant de la cantine, Tom voit qu’un camarade a renversé son plateau et que personne ne l’aide.', q: 'Quelle est la réaction la plus adaptée ?', a: 'l’aider à ramasser ou prévenir un adulte', d: ['filmer la scène pour rire', 'passer sans rien dire en se moquant', 'marcher dans les restes'], e: 'Aider ou prévenir un adulte, c’est faire preuve de solidarité.' }),
      situation({ c: 'Lina pense qu’une règle sur l’usage du téléphone est injuste.', q: 'Que peut-elle faire ?', a: 'en parler calmement avec ses délégués ou un adulte', d: ['ne plus la respecter', 'pousser toute la classe à désobéir', 'insulter le professeur'], e: 'On peut discuter une règle et proposer de la changer, sans l’enfreindre.', l: 2 }),
      situation({ c: 'Sami a écrit au feutre sur une table de la salle de sciences.', q: 'Quelle mesure est la plus éducative ?', a: 'nettoyer la table (mesure de réparation)', d: ['ne rien faire', 'accuser un autre élève', 'casser la table'], e: 'Réparer permet de comprendre les conséquences de son acte.' }),
      situation({ c: 'Jade arrive en retard en cours sans raison.', q: 'Que doit-elle faire ?', a: 'frapper, s’excuser et passer par la vie scolaire si c’est la règle', d: ['entrer en claquant la porte', 'rester dans le couloir toute l’heure', 'rentrer chez elle'], e: 'La ponctualité est un devoir ; les retards se signalent selon le règlement.' }),
      { q: 'Qui vote le règlement intérieur d’un collège ?', a: 'le conseil d’administration', d: ['un seul professeur', 'les élèves de 6e seulement', 'la mairie seule'], e: 'Des représentants des personnels, des parents et des élèves siègent au conseil d’administration.', l: 3 },
    ],
    vf: [
      { s: 'Le règlement intérieur s’applique aussi aux élèves qui ne l’ont pas lu.', v: true, e: 'Il est remis à chaque famille : nul ne peut l’ignorer.' },
      { s: 'Si une règle me paraît injuste, j’ai le droit de ne pas la respecter.', v: false, e: 'On respecte la règle et on peut demander à en discuter.' },
      { s: 'Les élèves ont des droits mais aussi des devoirs.', v: true, e: 'Droits (être protégé, s’exprimer…) et devoirs (assiduité, respect…) vont ensemble.' },
      { s: 'Abîmer le matériel du collège ne gêne personne.', v: false, e: 'Le matériel est partagé et payé par la collectivité : tout le monde en pâtit.' },
      { s: 'Une sanction scolaire a aussi pour but d’aider l’élève à comprendre son erreur.', v: true, e: 'Elle est éducative, pas seulement punitive.', l: 2 },
    ],
    ordre: [
      { q: 'Un élève a abîmé un livre du CDI. Remets les étapes dans le bon ordre.', items: ['il reconnaît ce qu’il a fait', 'il prévient la professeure documentaliste', 'il participe à la réparation ou au remplacement', 'il fait plus attention ensuite'], e: 'Reconnaître, prévenir, réparer, puis changer son comportement : c’est la démarche responsable.', n: 'Responsabilité' },
    ],
    cat: [
      { label: 'tous les DEVOIRS des élèves', members: ['être à l’heure', 'faire son travail', 'respecter les autres', 'prendre soin du matériel'], others: ['être protégé', 'élire des délégués', 'être écouté', 's’exprimer avec respect'], e: 'Les devoirs sont ce que l’élève doit faire ; les droits, ce qui lui est garanti.', n: 'Droits et devoirs' },
    ],
  }),
};
