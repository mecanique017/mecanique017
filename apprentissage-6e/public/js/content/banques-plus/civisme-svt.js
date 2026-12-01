// Questions supplémentaires : Civisme (mises en situation comprises) et SVT de lycée.
import { situation } from '../civisme/situation.js';

export default {
  'civ-regles': {
    notion: 'Règles collectives',
    qcm: [
      { q: 'À quoi sert le carnet de correspondance (ou de liaison) ?', a: 'à communiquer entre la famille et le collège', d: ['à noter les devoirs uniquement', 'à dessiner', 'à rien'], e: 'Absences, retards, informations et rendez-vous y sont notés.' },
      { q: 'Qui est le CPE ?', a: 'le conseiller principal d’éducation, qui suit la vie scolaire des élèves', d: ['un professeur de sport', 'le cuisinier', 'un élève'], e: 'Il gère les absences, la discipline et écoute les élèves.' },
      { q: 'Que signifie être « assidu » ?', a: 'être présent régulièrement à tous les cours', d: ['être toujours premier', 'parler beaucoup', 'arriver en retard'], e: 'L’assiduité est une obligation scolaire.' },
      situation({ c: 'Léa a oublié son matériel pour la troisième fois cette semaine.', q: 'Que peut-elle faire ?', a: 'préparer son sac la veille avec l’emploi du temps', d: ['prendre celui d’un camarade sans demander', 'ne plus venir', 'accuser ses parents'], e: 'S’organiser est une façon d’assumer ses responsabilités.' }),
      situation({ c: 'Pendant un exercice, Noé a besoin de parler à son voisin.', q: 'Quelle attitude est adaptée ?', a: 'lever la main ou attendre le bon moment', d: ['crier à travers la classe', 'se lever sans permission', 'lancer un papier'], e: 'Respecter la parole et le travail des autres.' }),
    ],
    vf: [
      { s: 'Le téléphone portable est interdit pendant les cours au collège, sauf usage pédagogique autorisé.', v: true, e: 'La loi de 2018 encadre l’usage du téléphone dans les écoles et collèges.', l: 2 },
      { s: 'Les élèves élisent leurs délégués de classe.', v: true, e: 'L’élection a lieu en début d’année.' },
      { s: 'Une absence n’a pas besoin d’être justifiée.', v: false, e: 'Toute absence doit être justifiée par la famille.' },
    ],
  },
  'civ-valeurs': {
    notion: 'Valeurs de la République',
    qcm: [
      { q: 'Quelle femme symbolise la République française ?', a: 'Marianne', d: ['Jeanne d’Arc', 'Athéna', 'Cléopâtre'], e: 'On trouve son buste dans les mairies.' },
      { q: 'Quelles sont les couleurs du drapeau français ?', a: 'bleu, blanc, rouge', d: ['vert, blanc, rouge', 'bleu, jaune, rouge', 'noir, rouge, or'], e: 'Le drapeau tricolore date de la Révolution.' },
      { q: 'Qui peut voter aux élections en France ?', a: 'les citoyens français majeurs inscrits sur les listes', d: ['tous les enfants', 'seulement les hommes', 'seulement les élus'], e: 'Le droit de vote s’acquiert à 18 ans.' },
      { q: 'Depuis quelle année les femmes votent-elles en France ?', a: '1944 (premier vote en 1945)', d: ['1789', '1900', '1981'], e: 'L’ordonnance du 21 avril 1944 accorde le droit de vote aux femmes.', l: 2 },
      situation({ c: 'Inès entend un camarade dire qu’« une religion est meilleure que les autres » et vouloir l’imposer à tous.', q: 'Quelle réponse correspond à la laïcité ?', a: 'chacun est libre de ses convictions, sans les imposer aux autres', d: ['il a raison, tout le monde doit le suivre', 'il faut interdire toutes les religions', 'il faut se moquer de lui'], e: 'La laïcité garantit la liberté de conscience de chacun.' }),
    ],
    vf: [
      { s: 'Le vote en France est secret.', v: true, e: 'L’isoloir garantit le secret du vote.' },
      { s: 'La Marseillaise est l’hymne national.', v: true, e: 'Elle est inscrite dans la Constitution.' },
      { s: 'La fraternité, c’est ne s’occuper que de soi.', v: false, e: 'C’est la solidarité entre tous.' },
    ],
  },
  'civ-diversite': {
    notion: 'Respect de la diversité',
    qcm: [
      { q: 'Qu’est-ce que l’empathie ?', a: 'la capacité à comprendre ce que ressent l’autre', d: ['l’envie de gagner', 'la peur des autres', 'l’indifférence'], e: 'Se mettre à la place de l’autre aide à respecter.' },
      { q: 'Le sexisme consiste à…', a: 'traiter quelqu’un différemment à cause de son sexe', d: ['faire du sport', 'aimer la musique', 'travailler en groupe'], e: 'L’égalité filles-garçons est un principe de la République.' },
      situation({ c: 'Tom refuse que Lina joue au foot à la récréation « parce que c’est une fille ».', q: 'Comment réagir ?', a: 'rappeler que tout le monde peut jouer, filles comme garçons', d: ['approuver Tom', 'rire avec lui', 'dire à Lina de partir'], e: 'Le sport est pour tous : c’est une question d’égalité.' }),
      situation({ c: 'Un nouvel élève arrive en cours d’année et parle encore mal le français.', q: 'Que peux-tu faire ?', a: 'l’accueillir et l’aider à trouver ses repères', d: ['se moquer de son accent', 'l’ignorer', 'l’imiter'], e: 'Accueillir l’autre, c’est la fraternité au quotidien.' }),
      situation({ c: 'Sur un groupe de la classe, une photo d’un élève est commentée pour se moquer de son poids.', q: 'Quelle est la bonne réaction ?', a: 'ne pas réagir par des rires, soutenir l’élève et prévenir un adulte', d: ['ajouter un commentaire', 'partager la photo', 'quitter le groupe sans rien dire à personne'], e: 'Se moquer de l’apparence est blessant et peut relever du harcèlement.' }),
    ],
    vf: [
      { s: 'Les filles et les garçons ont les mêmes droits.', v: true, e: 'C’est le principe d’égalité.' },
      { s: 'Se moquer de l’accent de quelqu’un est sans conséquence.', v: false, e: 'Cela peut blesser et exclure.' },
      { s: 'L’accessibilité permet aux personnes handicapées de participer comme les autres.', v: true, e: 'Rampes, ascenseurs, documents adaptés…' },
    ],
  },
  'civ-harcelement': {
    notion: 'Harcèlement',
    qcm: [
      { q: 'Quel est le rôle d’un « ambassadeur » ou élève référent contre le harcèlement ?', a: 'repérer, écouter et alerter les adultes', d: ['punir les harceleurs lui-même', 'filmer les disputes', 'garder le secret'], e: 'Il fait le lien entre élèves et adultes.' },
      { q: 'Quelle attitude NE fait PAS partie des bons réflexes face au harcèlement ?', a: 'se venger en harcelant à son tour', d: ['en parler à un adulte', 'garder des preuves', 'soutenir la victime'], e: 'La vengeance aggrave la situation.' },
      situation({ c: 'Hugo reçoit des surnoms blessants depuis des semaines. Il a honte et n’ose rien dire.', q: 'Que peut-il faire ?', a: 'parler à un adulte de confiance ou appeler le 3018', d: ['attendre que ça passe', 'changer de collège sans rien dire', 'se faire du mal'], e: 'Parler est la première étape pour que ça s’arrête. Ce n’est jamais de sa faute.' }),
      situation({ c: 'Un groupe crée un faux compte pour se moquer d’une élève.', q: 'Comment qualifier ce comportement ?', a: 'du cyberharcèlement, puni par la loi', d: ['une blague sans importance', 'une liberté d’expression', 'un jeu'], e: 'Usurper une identité et humilier en ligne est grave.' }),
      situation({ c: 'Ton ami te confie qu’il est harcelé mais te demande de ne rien dire.', q: 'Que fais-tu ?', a: 'je l’écoute, puis je l’encourage à en parler à un adulte, ou j’alerte moi-même pour le protéger', d: ['je garde le secret quoi qu’il arrive', 'je le répète à toute la classe', 'je m’éloigne de lui'], e: 'Protéger un ami passe parfois par l’aide d’un adulte.' }),
    ],
    vf: [
      { s: 'Le harcèlement peut avoir des conséquences graves sur la santé de la victime.', v: true, e: 'Stress, isolement, décrochage scolaire…' },
      { s: 'Un harceleur ne risque aucune sanction s’il a moins de 13 ans.', v: false, e: 'Des sanctions scolaires et des mesures éducatives existent à tout âge.', l: 2 },
      { s: 'Le 3018 est gratuit et confidentiel.', v: true, e: 'Il aide les jeunes et les familles.' },
    ],
  },
  'civ-relations': {
    notion: 'Communication et conflits',
    qcm: [
      { q: 'Qu’est-ce qu’une écoute active ?', a: 'écouter sans interrompre et reformuler ce que l’autre dit', d: ['préparer sa réponse sans écouter', 'regarder son téléphone', 'couper la parole'], e: 'Reformuler montre qu’on a compris.' },
      { q: 'Pour présenter des excuses sincères, il faut…', a: 'reconnaître ce qu’on a fait et proposer de réparer', d: ['dire « désolé » en riant', 'accuser l’autre', 'attendre qu’il oublie'], e: 'Une excuse sincère répare la relation.' },
      situation({ c: 'Chloé est en colère car Yanis a pris sa place à la cantine.', q: 'Quelle phrase est la plus adaptée ?', a: '« Je suis contrariée : je m’étais assise ici avant. On peut trouver une solution ? »', d: ['« Dégage ! »', '« T’es vraiment nul. »', 'ne rien dire et bouder toute la journée'], e: 'Un message clair en « je » désamorce le conflit.' }),
      situation({ c: 'Un enseignant rend une copie avec une note que Sami trouve injuste.', q: 'Comment réagir ?', a: 'demander calmement un rendez-vous pour comprendre la note', d: ['déchirer la copie devant lui', 'l’insulter', 'en parler mal sur les réseaux'], e: 'Le dialogue respectueux est la bonne voie.' }),
      situation({ c: 'En groupe, deux élèves n’arrivent pas à se mettre d’accord sur le thème de l’exposé.', q: 'Quelle solution est constructive ?', a: 'lister les idées, en discuter puis voter ou combiner', d: ['laisser le plus fort décider', 'abandonner le projet', 'se disputer jusqu’à la fin de l’heure'], e: 'La coopération passe par des règles de décision.' }),
    ],
    vf: [
      { s: 'S’excuser est un signe de faiblesse.', v: false, e: 'C’est un signe de maturité et de respect.' },
      { s: 'On peut être en désaccord avec un adulte en restant poli.', v: true, e: 'Le respect n’empêche pas d’exprimer son avis.' },
      { s: 'Crier plus fort permet toujours de régler un conflit.', v: false, e: 'Cela l’aggrave le plus souvent.' },
    ],
  },
  'civ-numerique': {
    notion: 'Citoyenneté numérique',
    qcm: [
      { q: 'Qu’est-ce que l’« hameçonnage » (phishing) ?', a: 'un faux message qui cherche à voler des informations', d: ['un jeu vidéo', 'une sauvegarde', 'un antivirus'], e: 'Ne jamais cliquer sur un lien douteux ni donner ses codes.' },
      { q: 'Quelle est la meilleure façon de régler la confidentialité d’un compte ?', a: 'le mettre en privé et n’accepter que des personnes connues', d: ['le laisser public pour avoir plus d’abonnés', 'accepter tout le monde', 'publier son adresse'], e: 'Limiter la visibilité protège sa vie privée.' },
      situation({ c: 'Un message annonce : « Tu as gagné un téléphone ! Clique vite et entre tes coordonnées. »', q: 'Que fais-tu ?', a: 'je ne clique pas et je supprime le message', d: ['je clique vite', 'j’envoie mes coordonnées', 'je le transfère à tous mes amis'], e: 'C’est une arnaque classique.' }),
      situation({ c: 'Tes amis jouent à un jeu en ligne jusqu’à minuit tous les soirs.', q: 'Quelle attitude est raisonnable ?', a: 'limiter son temps d’écran pour garder un bon sommeil', d: ['jouer encore plus tard', 'ne plus dormir', 'mentir à ses parents'], e: 'Le sommeil est essentiel pour la santé et l’apprentissage.' }),
      situation({ c: 'Quelqu’un publie une rumeur sur un professeur.', q: 'Que fais-tu ?', a: 'je ne la partage pas : elle peut être fausse et blessante', d: ['je la partage', 'j’en rajoute', 'je la crois sans vérifier'], e: 'Diffuser une rumeur peut nuire gravement à une personne.' }),
    ],
    vf: [
      { s: 'Un ami peut connaître mon mot de passe sans risque.', v: false, e: 'Un mot de passe est personnel et secret.' },
      { s: 'Ce qui est publié sur Internet peut rester visible très longtemps.', v: true, e: 'Les copies et captures circulent.' },
      { s: 'Je peux demander la suppression d’une photo de moi publiée sans mon accord.', v: true, e: 'C’est mon droit à l’image.' },
    ],
  },
  'svt-biodiversite': {
    notion: 'Biodiversité et évolution',
    qcm: [
      { q: 'Qu’est-ce qu’un allèle ?', a: 'une version d’un gène', d: ['un organite', 'une espèce', 'une cellule'], e: 'Par exemple, des allèles du gène de la couleur des yeux.' },
      { q: 'Qu’est-ce qu’un écosystème ?', a: 'un milieu de vie et l’ensemble des êtres vivants qui y vivent', d: ['une seule espèce', 'un gène', 'un fossile'], e: 'Biotope (milieu) + biocénose (êtres vivants).' },
      { q: 'Qui a proposé la théorie de l’évolution par sélection naturelle (1859) ?', a: 'Charles Darwin', d: ['Louis Pasteur', 'Isaac Newton', 'Marie Curie'], e: 'Dans « L’Origine des espèces ».' },
      { q: 'Une espèce exotique envahissante est…', a: 'une espèce introduite qui prolifère et menace les espèces locales', d: ['une espèce disparue', 'une espèce protégée', 'une plante d’intérieur'], e: 'Exemple : le frelon asiatique en France.', l: 2 },
      { q: 'Que mesure-t-on pour estimer la biodiversité spécifique d’un milieu ?', a: 'le nombre d’espèces et leur abondance', d: ['la température', 'l’altitude', 'la couleur du sol'], e: 'On réalise des inventaires.' },
      { q: 'Pourquoi la dérive génétique est-elle qualifiée d’aléatoire ?', a: 'la transmission des allèles d’une génération à l’autre se fait au hasard', d: ['elle favorise toujours les meilleurs allèles', 'elle dépend du climat', 'elle crée des mutations'], e: 'Contrairement à la sélection, elle ne dépend pas d’un avantage.', l: 2 },
      { q: 'La crise biologique de la fin du Crétacé, il y a 66 millions d’années, a vu disparaître…', a: 'les dinosaures non aviens', d: ['les mammifères', 'toutes les plantes', 'les bactéries'], e: 'Une météorite et un volcanisme intense en seraient responsables.', l: 2 },
    ],
    vf: [
      { s: 'Deux populations isolées géographiquement peuvent évoluer différemment.', v: true, e: 'Mutations, sélection et dérive diffèrent : cela peut mener à de nouvelles espèces.', l: 2 },
      { s: 'La biodiversité génétique concerne les différences entre individus d’une même espèce.', v: true, e: 'Les individus portent des allèles différents.' },
      { s: 'Préserver les haies et les zones humides aide la biodiversité.', v: true, e: 'Ce sont des habitats et des corridors pour de nombreuses espèces.' },
    ],
  },
  'svt-cellule': {
    notion: 'La cellule',
    qcm: [
      { q: 'Qui a observé pour la première fois des cellules (dans du liège) au XVIIe siècle ?', a: 'Robert Hooke', d: ['Charles Darwin', 'Louis Pasteur', 'Gregor Mendel'], e: 'En 1665, au microscope.', l: 2 },
      { q: 'Quelle molécule est la principale source d’énergie produite par la photosynthèse ?', a: 'le glucose', d: ['l’eau', 'le sel', 'le dioxygène'], e: 'Le dioxygène est rejeté ; le glucose est stocké ou utilisé.' },
      { q: 'Quels sont les besoins d’une cellule chlorophyllienne pour la photosynthèse ?', a: 'lumière, eau et dioxyde de carbone', d: ['seulement du glucose', 'de l’azote et de l’hélium', 'aucun'], e: '6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ (avec l’énergie lumineuse).', l: 2 },
      { q: 'Un organisme formé d’une seule cellule est…', a: 'unicellulaire', d: ['pluricellulaire', 'végétal forcément', 'un virus'], e: 'Exemples : bactéries, levures, paramécies.' },
      { q: 'Quelle enveloppe contrôle les échanges entre la cellule et son milieu ?', a: 'la membrane plasmique', d: ['le noyau', 'la paroi seule', 'le chloroplaste'], e: 'Elle laisse entrer et sortir certaines substances.' },
      { q: 'Un virus est-il une cellule ?', a: 'non, il n’a pas de métabolisme propre et dépend d’une cellule hôte', d: ['oui, c’est une bactérie', 'oui, c’est une cellule végétale', 'oui, c’est un organite'], e: 'Les virus ne se multiplient qu’en infectant des cellules.', l: 3 },
    ],
    vf: [
      { s: 'Toutes les cellules contiennent des chloroplastes.', v: false, e: 'Seules les cellules chlorophylliennes en ont.' },
      { s: 'Les levures sont des champignons unicellulaires.', v: true, e: 'Elles servent à faire le pain et la bière.' },
      { s: 'La respiration cellulaire consomme du dioxygène.', v: true, e: 'Elle consomme du glucose et du dioxygène et produit du CO₂.' },
    ],
  },
  'svt-meiose': {
    notion: 'Méiose et fécondation',
    qcm: [
      { q: 'Que sont des chromosomes homologues ?', a: 'deux chromosomes d’une même paire, portant les mêmes gènes', d: ['deux chromosomes identiques en tout point', 'deux gamètes', 'deux cellules filles'], e: 'L’un vient du père, l’autre de la mère.' },
      { q: 'Combien de chromatides possède un chromosome après la réplication ?', a: 'deux', d: ['une', 'quatre', 'vingt-trois'], e: 'Les deux chromatides sœurs sont reliées au centromère.', l: 2 },
      { q: 'Qu’est-ce qu’un caryotype ?', a: 'la présentation des chromosomes d’une cellule rangés par paires', d: ['un organite', 'un type de gamète', 'une mutation'], e: 'Il permet de repérer des anomalies du nombre de chromosomes.' },
      { q: 'Quelle anomalie correspond à trois chromosomes 21 ?', a: 'la trisomie 21', d: ['la monosomie X', 'le daltonisme', 'l’hémophilie'], e: 'Elle résulte souvent d’une mauvaise séparation des chromosomes pendant la méiose.', l: 2 },
      { q: 'Chez l’être humain, quels chromosomes déterminent le sexe ?', a: 'les chromosomes X et Y', d: ['les chromosomes 1 et 2', 'le chromosome 21', 'aucun'], e: 'XX chez la femme, XY chez l’homme (le plus souvent).' },
      { q: 'Combien de combinaisons de chromosomes un être humain peut-il produire par le seul brassage interchromosomique ?', a: '2²³, soit environ 8,4 millions', d: ['23', '46', '2 × 23 = 46'], e: '23 paires, 2 possibilités chacune.', l: 3 },
    ],
    vf: [
      { s: 'Les crossing-over peuvent créer de nouvelles associations d’allèles sur un même chromosome.', v: true, e: 'C’est le brassage intrachromosomique.' },
      { s: 'Un ovule humain contient 46 chromosomes.', v: false, e: 'Il en contient 23 (cellule haploïde).' },
      { s: 'Deux frères et sœurs (hors vrais jumeaux) ont des génomes différents.', v: true, e: 'Grâce aux brassages et à la fécondation.' },
    ],
  },
};
