// Civisme – Citoyen numérique : respect en ligne, droit à l'image, données personnelles.
import { bankGenerators } from '../bank.js';
import { situation } from './situation.js';

export default {
  id: 'civ-numerique',
  subject: 'civisme',
  subjectName: 'Civisme',
  domain: 'Citoyenneté numérique',
  grade: '3e',
  title: 'Citoyen numérique',
  emoji: '📱',
  color: '#0e7c86',
  summary: 'Respecter les autres en ligne, le droit à l’image, protéger ses données personnelles et sa vie privée, vérifier une information avant de la partager.',
  lesson: {
    intro: 'Sur Internet, les **mêmes règles** qu’ailleurs s’appliquent : respect, loi, responsabilité. Mais ce qu’on publie peut être **copié, partagé et rester longtemps**.',
    rules: [
      { title: 'Le droit à l’image', text: 'Chaque personne a un **droit à l’image** : on ne publie pas la photo ou la vidéo de quelqu’un **sans son accord** (et celui de ses parents s’il est mineur).', examples: ['Filmer un camarade en cours et le publier sans son accord est interdit.'] },
      { title: 'Protéger ses données personnelles', text: 'Nom complet, adresse, téléphone, école, mots de passe, photos : ce sont des **données personnelles**. On en partage **le moins possible**. On utilise des **mots de passe solides** et on ne les donne à personne. En France, avant **15 ans**, l’inscription à certains services en ligne demande en principe l’**accord d’un parent**.', examples: ['Un pseudo qui ne révèle ni ton nom ni ton âge est plus sûr.'] },
      { title: 'Respect en ligne', text: 'Insulter, menacer, harceler ou se moquer **en ligne** est aussi **puni par la loi** qu’en face. Derrière l’écran, il y a une **vraie personne**.', examples: [] },
      { title: 'Vérifier avant de partager', text: 'Avant de partager une information : **qui** l’a publiée ? **Quand** ? D’**autres sources** sérieuses disent-elles la même chose ? Une fausse information partagée peut **blesser** ou **tromper** beaucoup de gens.', examples: ['Un titre choquant sans source fiable : méfiance !'] },
    ],
    pitfalls: [
      'Un message « privé » peut être capturé et partagé : on n’écrit rien qu’on regretterait de voir public.',
      'Supprimer une publication ne garantit pas qu’elle a disparu : elle a pu être copiée.',
    ],
    tip: 'Avant de publier, demande-toi : « Est-ce que je serais d’accord pour que tout le collège le voie ? »',
  },
  generators: bankGenerators({
    notion: 'Citoyenneté numérique',
    hint: 'Pense au droit à l’image (accord de la personne), aux données personnelles (partager le moins possible) et à la vérification des sources.',
    qcm: [
      { q: 'Peut-on publier la photo d’un camarade sans lui demander ?', a: 'non, il faut son accord (et celui de ses parents s’il est mineur)', d: ['oui, si la photo est jolie', 'oui, si on la publie en privé', 'oui, s’il est notre ami'], e: 'C’est le droit à l’image.' },
      { q: 'Laquelle de ces informations est une donnée personnelle à protéger ?', a: 'ton adresse', d: ['la capitale de la France', 'la météo du jour', 'le titre d’un film'], e: 'Adresse, téléphone, nom complet, mots de passe… sont des données personnelles.' },
      { q: 'Un bon mot de passe…', a: 'est long, varié et n’est donné à personne', d: ['est ta date de naissance', 'est « 123456 »', 'se partage avec ses amis'], e: 'Un mot de passe long et secret protège ton compte.' },
      { q: 'Avant de partager une information choquante, il faut…', a: 'vérifier la source et la comparer avec d’autres sources sérieuses', d: ['la partager vite avant les autres', 'la croire si elle a beaucoup de « likes »', 'ajouter des détails'], e: 'Le nombre de partages ne prouve pas qu’une information est vraie.' },
      { q: 'Insulter quelqu’un en ligne est…', a: 'puni par la loi, comme dans la vie réelle', d: ['autorisé avec un pseudo', 'sans conséquence', 'permis si c’est une blague'], e: 'L’anonymat apparent ne protège pas de la loi.' },
      { q: 'En France, avant quel âge l’inscription à certains services en ligne demande-t-elle en principe l’accord d’un parent ?', a: '15 ans', d: ['8 ans', '18 ans', '21 ans'], e: 'C’est l’âge fixé par la loi Informatique et libertés pour le consentement au traitement des données.', l: 3 },
      situation({ c: 'Pendant une sortie, Aya prend une photo drôle d’un camarade qui trébuche et veut la publier.', q: 'Que doit-elle faire ?', a: 'demander l’accord du camarade, et ne pas la publier s’il refuse', d: ['la publier, c’est drôle', 'la publier en floutant à moitié', 'l’envoyer à toute la classe'], e: 'Sans accord, publier l’image de quelqu’un viole son droit à l’image et peut l’humilier.' }),
      situation({ c: 'Un inconnu rencontré dans un jeu en ligne demande à Léo son adresse et son collège « pour lui envoyer un cadeau ».', q: 'Quelle est la bonne réaction ?', a: 'ne rien donner et en parler à un adulte', d: ['donner l’adresse, c’est gentil', 'donner seulement le nom du collège', 'envoyer une photo de sa maison'], e: 'On ne donne jamais ses informations personnelles à un inconnu.' }),
      situation({ c: 'Une vidéo affirme qu’un produit guérit toutes les maladies. Elle est très partagée.', q: 'Que fais-tu avant de la partager ?', a: 'je vérifie la source et ce qu’en disent des sources fiables', d: ['je la partage, elle a beaucoup de vues', 'je la partage avec mes grands-parents', 'je la commente sans la regarder'], e: 'Une information non vérifiée peut tromper et mettre en danger.', l: 2 }),
    ],
    vf: [
      { s: 'Une publication supprimée a forcément disparu d’Internet.', v: false, e: 'Elle a pu être copiée ou capturée avant.' },
      { s: 'Le droit à l’image protège chaque personne, même mineure.', v: true, e: 'Il faut l’accord de la personne et, pour un mineur, de ses parents.' },
      { s: 'Un pseudo permet de dire n’importe quoi sans conséquence.', v: false, e: 'Les auteurs de messages illégaux peuvent être identifiés et poursuivis.' },
      { s: 'Il vaut mieux partager le moins possible d’informations personnelles en ligne.', v: true, e: 'C’est le principe de prudence : moins on en dit, mieux on est protégé.' },
      { s: 'Une information partagée des milliers de fois est forcément vraie.', v: false, e: 'La popularité ne prouve rien : il faut vérifier les sources.' },
    ],
    ordre: [
      { q: 'Remets dans l’ordre les étapes pour vérifier une information.', items: ['je regarde qui l’a publiée', 'je regarde la date', 'je cherche si des sources sérieuses disent la même chose', 'je décide de partager ou non'], e: 'Source, date, recoupement, puis décision.', n: 'Esprit critique' },
    ],
    cat: [
      { label: 'toutes les DONNÉES PERSONNELLES', members: ['ton adresse', 'ton numéro de téléphone', 'ton mot de passe', 'ton nom et ton prénom', 'une photo de toi'], others: ['la capitale de l’Italie', 'la recette des crêpes', 'le score d’un match', 'la date de la fête nationale'], e: 'Une donnée personnelle permet d’identifier une personne ou de la concerner directement.', n: 'Données personnelles' },
    ],
  }),
};
