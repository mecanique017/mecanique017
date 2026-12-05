// Questions « expert » : plus exigeantes (niveaux 2 et 3), pour toutes les matières.
// Elles n'apparaissent qu'aux niveaux Moyen / Difficile (champ l), donc quand l'élève progresse.
const X = (q, a, d, e, l = 3) => ({ q, a, d, e, l });
const V = (s, v, e, l = 3) => ({ s, v, e, l });

export default {
  // ------------------------------------------------------------------ FRANÇAIS
  'classes-grammaticales': {
    notion: 'Classes grammaticales (expert)',
    qcm: [
      X('Dans « Il marche vite », quelle est la classe de « vite » ?', 'adverbe', ['adjectif', 'nom', 'verbe'], '« Vite » modifie le verbe « marche » et est invariable.'),
      X('Dans « Le rire de Paul est communicatif », « rire » est…', 'un nom (verbe à l’infinitif employé comme nom)', ['un verbe conjugué', 'un adjectif', 'un adverbe'], 'Précédé d’un déterminant, l’infinitif est ici nominalisé.'),
      X('Dans « Je le lui ai donné », combien y a-t-il de pronoms ?', '3', ['1', '2', '4'], '« Je », « le » et « lui » sont des pronoms personnels.'),
      X('Dans « Leur chien leur obéit », quelle est la classe du second « leur » ?', 'pronom personnel', ['déterminant possessif', 'adjectif', 'nom'], 'Devant un verbe, « leur » est un pronom ; devant un nom, un déterminant.', 2),
      X('Quelle est la classe de « dont » dans « le livre dont je parle » ?', 'pronom relatif', ['conjonction de coordination', 'préposition', 'adverbe'], 'Il reprend « le livre » et introduit une proposition relative.'),
    ],
    vf: [
      V('« Mais, ou, et, donc, or, ni, car » sont des conjonctions de coordination.', true, 'Moyen mnémotechnique : « Mais où est donc Ornicar ? ».', 2),
      V('Dans « C’est un très bon élève », « très » est un adjectif.', false, '« Très » est un adverbe : il modifie l’adjectif « bon ».'),
      V('« Que » peut être pronom relatif, conjonction de subordination ou pronom interrogatif.', true, 'Ex. : « le film que j’aime » / « je sais que tu viens » / « Que fais-tu ? ».'),
    ],
  },
  fonctions: {
    notion: 'Fonctions dans la phrase (expert)',
    qcm: [
      X('Dans « Il semble fatigué », quelle est la fonction de « fatigué » ?', 'attribut du sujet', ['COD', 'complément circonstanciel', 'épithète'], '« Sembler » est un verbe d’état.'),
      X('Dans « On l’a élu délégué », quelle est la fonction de « délégué » ?', 'attribut du COD', ['attribut du sujet', 'COD', 'COI'], '« Délégué » qualifie « l’ » (COD) par l’intermédiaire du verbe.'),
      X('Dans « Il parle de ses vacances à sa sœur », combien de compléments d’objet ?', '2 (un COI et un COS)', ['1', '0', '3'], '« de ses vacances » (COI) et « à sa sœur » (COS / second complément).'),
      X('Dans « Au loin brillait une lumière », quel est le sujet ?', 'une lumière', ['au loin', 'brillait', 'il n’y en a pas'], 'Le sujet est inversé : « Une lumière brillait au loin ».', 2),
      X('Dans « La maison de mon oncle », quelle est la fonction de « de mon oncle » ?', 'complément du nom', ['COI', 'complément circonstanciel de lieu', 'attribut'], 'Il complète le nom « maison ».', 2),
    ],
    vf: [
      V('Un complément circonstanciel peut généralement être déplacé ou supprimé.', true, 'C’est ce qui le distingue d’un complément d’objet.', 2),
      V('Dans « Il demeure calme », « calme » est COD.', false, '« Demeurer » est un verbe d’état : « calme » est attribut du sujet.'),
      V('Dans « Je pense à toi », « à toi » est un COI.', true, 'On pense « à quelqu’un ».'),
    ],
  },
  'accords-gn': {
    notion: 'Accords dans le groupe nominal (expert)',
    qcm: [
      X('Quelle écriture est correcte ?', 'des chemises bleu clair', ['des chemises bleues claires', 'des chemises bleus clairs', 'des chemises bleue claire'], 'Un adjectif de couleur composé reste invariable.'),
      X('Quelle écriture est correcte ?', 'des robes marron', ['des robes marrons', 'des robe marron', 'des robes marronnes'], 'Les noms employés comme couleur (marron, orange) sont invariables, sauf rose, mauve, fauve, pourpre…'),
      X('Quelle écriture est correcte ?', 'une demi-heure', ['une demie-heure', 'une demi heure', 'une demie heure'], '« Demi » placé devant le nom est invariable et suivi d’un trait d’union.'),
      X('Quelle écriture est correcte ?', 'deux heures et demie', ['deux heures et demi', 'deux heures et demies', 'deux heure et demie'], 'Après le nom, « demi » s’accorde en genre seulement.'),
      X('Quelle écriture est correcte ?', 'quatre-vingts élèves', ['quatre-vingt élèves', 'quatres-vingts élèves', 'quatre vingt élèves'], '« Vingt » prend un s quand il est multiplié et termine le nombre.', 2),
    ],
    vf: [
      V('On écrit « mille » sans s : « deux mille euros ».', true, '« Mille » est invariable.'),
      V('On écrit « quatre-vingt-trois » avec un s à « vingt ».', false, '« Vingt » ne prend pas de s s’il est suivi d’un autre nombre.'),
      V('On écrit « des pulls orange ».', true, '« Orange » est un nom de fruit employé comme couleur : invariable.'),
    ],
  },
  'accord-sujet-verbe': {
    notion: 'Accord sujet-verbe (expert)',
    qcm: [
      X('Complète : « La plupart des élèves … venus. »', 'sont', ['est', 'es', 'sommes'], 'Avec « la plupart de » + pluriel, le verbe se met au pluriel.'),
      X('Complète : « C’est moi qui … raison. »', 'ai', ['a', 'as', 'ont'], 'Le verbe s’accorde avec l’antécédent de « qui » : « moi » → 1re personne.'),
      X('Complète : « Toi et moi … partir. »', 'devons', ['doivent', 'devez', 'doit'], '« Toi et moi » = « nous ».'),
      X('Complète : « Les enfants que je vois … dans la cour. »', 'jouent', ['joue', 'jouons', 'joues'], 'Le sujet de « jouer » est « les enfants », pas « je ».', 2),
      X('Complète : « Ni Paul ni Marie ne … venus. »', 'sont', ['est', 'es', 'sommes'], 'Avec « ni… ni… » de sens additif, le pluriel est d’usage.'),
    ],
    vf: [
      V('Dans « Que de livres il a lus ! », le verbe « a » s’accorde avec « livres ».', false, 'Le sujet est « il ».'),
      V('Dans « Chacun des joueurs a son maillot », le verbe est au singulier.', true, 'Le sujet est « chacun ».', 2),
      V('« Vous et lui irez au musée » est correct.', true, '« Vous et lui » = « vous ».'),
    ],
  },
  'conj-present': {
    notion: 'Présent de l’indicatif (expert)',
    qcm: [
      X('Quelle forme est correcte ?', 'il résout', ['il résoud', 'il résou', 'il résoue'], 'Les verbes en -soudre perdent le d : je résous, il résout.'),
      X('Quelle forme est correcte ?', 'tu peins', ['tu peints', 'tu pein', 'tu peind'], 'Verbes en -indre : je peins, tu peins, il peint.'),
      X('Quelle forme est correcte ?', 'nous jetons', ['nous jettons', 'nous jetonts', 'nous jètons'], 'Le t ne se double que devant un e muet : je jette, nous jetons.'),
      X('Quelle forme est correcte ?', 'il s’assoit (ou il s’assied)', ['il s’asseoit', 'il s’assoie', 'il s’assie'], 'Deux conjugaisons acceptées : je m’assois / je m’assieds.'),
      X('Quelle forme est correcte ?', 'vous dites', ['vous disez', 'vous dîtes', 'vous dits'], '« Dire » : vous dites (comme « vous faites »).', 2),
    ],
    vf: [
      V('On écrit « il coud » (verbe coudre).', true, '« Coudre » garde le d : je couds, il coud.'),
      V('On écrit « nous mangons ».', false, 'On ajoute un e pour garder le son [j] : nous mangeons.', 2),
      V('On écrit « il vainc » (verbe vaincre).', true, '« Vaincre » : je vaincs, il vainc.'),
    ],
  },
  'conj-imparfait-ps': {
    notion: 'Imparfait et passé simple (expert)',
    qcm: [
      X('Passé simple de « venir » à la 3e personne du pluriel :', 'ils vinrent', ['ils venirent', 'ils vinèrent', 'ils venurent'], 'Venir : je vins, ils vinrent.'),
      X('Passé simple de « croire » à la 1re personne du singulier :', 'je crus', ['je croyai', 'je crois', 'je crui'], 'Croire : je crus, il crut.'),
      X('Imparfait de « crier » à la 1re personne du pluriel :', 'nous criions', ['nous crions', 'nous criyons', 'nous crieons'], 'Radical « cri- » + terminaison « -ions ».'),
      X('Dans « Il lisait quand le téléphone sonna », quel temps exprime l’action soudaine ?', 'le passé simple', ['l’imparfait', 'le présent', 'le futur'], 'L’imparfait pose le décor ; le passé simple l’événement ponctuel.', 2),
      X('Passé simple de « naître » à la 3e personne du singulier :', 'il naquit', ['il naissa', 'il naît', 'il naissit'], 'Naître : je naquis, il naquit.'),
    ],
    vf: [
      V('Au passé simple, les verbes en -er ont la terminaison « -a » à la 3e personne du singulier.', true, 'Il chanta, il marcha.', 2),
      V('« Ils prirent » est le passé simple de « prendre ».', true, 'Prendre : je pris, ils prirent.'),
      V('« Nous payions » est au présent.', false, 'C’est l’imparfait (au présent : nous payons).'),
    ],
  },
  'conj-futur': {
    notion: 'Futur (expert)',
    qcm: [
      X('Futur de « envoyer » à la 1re personne du singulier :', 'j’enverrai', ['j’envoierai', 'j’envoyerai', 'j’enverai'], 'Radical irrégulier : enverr-.'),
      X('Futur de « courir » à la 2e personne du pluriel :', 'vous courrez', ['vous courez', 'vous courirez', 'vous courrerez'], 'Deux r au futur : je courrai.'),
      X('Futur de « cueillir » à la 1re personne du singulier :', 'je cueillerai', ['je cueillirai', 'je cueillrai', 'je cueillai'], 'Cueillir se conjugue au futur comme un verbe en -er.'),
      X('Futur de « acquérir » à la 3e personne du singulier :', 'il acquerra', ['il acquérira', 'il acquiera', 'il acquerrera'], 'Acquérir : j’acquerrai.'),
      X('Quelle phrase est au futur antérieur ?', 'Quand tu auras fini, tu sortiras.', ['Quand tu finiras, tu sortiras.', 'Quand tu avais fini, tu sortais.', 'Quand tu finis, tu sors.'], 'Auxiliaire au futur + participe passé.', 2),
    ],
    vf: [
      V('Le futur de « voir » est « je verrai ».', true, 'Voir : je verrai (deux r).', 2),
      V('« Je mourirai » est correct.', false, 'On écrit « je mourrai ».'),
      V('« Il appellera » prend deux l.', true, 'Appeler double le l devant un e muet.'),
    ],
  },
  homophones: {
    notion: 'Homophones (expert)',
    qcm: [
      X('Complète : « Quel… que soient tes raisons, reste poli. »', 'Quelles', ['Quelle', 'Quel', 'Qu’elles'], '« Quel que » s’accorde avec le sujet (« raisons », féminin pluriel).'),
      X('Complète : « … il fasse beau, nous sortirons. »', 'Quoiqu’', ['Quoi qu’', 'Quoique’', 'Quoi que'], '« Quoique » (en un mot) = bien que.'),
      X('Complète : « … tu dises, je ne changerai pas d’avis. »', 'Quoi que', ['Quoique', 'Quoiqu’', 'Quelque'], '« Quoi que » (deux mots) = quelle que soit la chose que.'),
      X('Complète : « Il est parti sans qu’on … ait dit au revoir. »', 'lui', ['l’y', 'lu', 'l’ui'], 'On dit au revoir « à lui ».', 2),
      X('Complète : « Je ne sais pas … il est. »', 'où', ['ou', 'oû', 'hou'], '« Où » indique le lieu.'),
    ],
    vf: [
      V('« Quelque » s’écrit en un mot devant un nom : « quelques amis ».', true, 'Il signifie « plusieurs ».', 2),
      V('On écrit « Je l’ai fait exprès, quand même ! » et « Quant à moi ».', true, '« Quant à » = en ce qui concerne.'),
      V('On écrit « Je me suis fais mal ».', false, 'Participe passé « fait » : je me suis fait mal.'),
    ],
  },
  vocabulaire: {
    notion: 'Vocabulaire (expert)',
    qcm: [
      X('Que signifie « éphémère » ?', 'qui dure peu de temps', ['qui est éternel', 'qui est très grand', 'qui est caché'], 'Du grec « ephêmeros » : qui ne dure qu’un jour.'),
      X('Quel est l’antonyme de « prolixe » ?', 'concis', ['bavard', 'long', 'confus'], 'Prolixe = qui s’exprime trop longuement.'),
      X('Que signifie le préfixe « anti- » ?', 'contre', ['avant', 'après', 'deux fois'], 'Antidote, antivol. Attention : « anté- » signifie avant.'),
      X('Que signifie « un euphémisme » ?', 'une expression qui atténue une réalité choquante', ['une exagération', 'une répétition', 'une contradiction'], 'Ex. : « il nous a quittés » pour « il est mort ».'),
      X('Quel mot est de la même famille que « terre » ?', 'atterrir', ['terrible', 'terreur', 'thermos'], 'Atterrir, terrain, terrestre. « Terrible » vient de « terreur ».', 2),
    ],
    vf: [
      V('« Inerte » et « inactif » sont des synonymes.', true, 'Qui ne bouge pas, sans activité.', 2),
      V('Un « paronyme » est un mot de sens contraire.', false, 'Ce sont des mots presque homonymes : « éruption » / « irruption ».'),
      V('« Bibliophile » désigne quelqu’un qui aime les livres.', true, 'Biblio- (livre) + -phile (qui aime).'),
    ],
  },
  'figures-de-style': {
    notion: 'Figures de style (expert)',
    qcm: [
      X('« Cette obscure clarté qui tombe des étoiles » (Corneille) est…', 'un oxymore', ['une comparaison', 'une hyperbole', 'une anaphore'], 'Deux termes contradictoires rapprochés.'),
      X('« Boire un verre » est…', 'une métonymie (le contenant pour le contenu)', ['une métaphore', 'une litote', 'une antithèse'], 'On boit le contenu, pas le verre.'),
      X('« Va, je ne te hais point » (Corneille) est…', 'une litote', ['une hyperbole', 'une personnification', 'un oxymore'], 'Dire moins pour suggérer plus : « je t’aime ».'),
      X('« Rome, l’unique objet de mon ressentiment ! Rome… » : la répétition en début de vers est…', 'une anaphore', ['une gradation', 'une périphrase', 'une ellipse'], 'Répétition d’un mot en tête de phrases ou de vers.'),
      X('« La Ville Lumière » pour désigner Paris est…', 'une périphrase', ['une métaphore filée', 'une hyperbole', 'une allitération'], 'Une expression remplace le mot.', 2),
    ],
    vf: [
      V('Une métaphore utilise un outil de comparaison (comme, tel…).', false, 'C’est la comparaison qui en utilise un.', 2),
      V('« Je meurs de faim » est une hyperbole.', true, 'Exagération.'),
      V('Une allitération est la répétition d’un même son consonne.', true, 'Ex. : « Pour qui sont ces serpents qui sifflent sur vos têtes ? ».'),
    ],
  },
  '5e-passe-compose': {
    notion: 'Passé composé (expert)',
    qcm: [
      X('Quelle phrase est correcte ?', 'Les pommes que j’ai mangées étaient bonnes.', ['Les pommes que j’ai mangé étaient bonnes.', 'Les pommes que j’ai mangés étaient bonnes.', 'Les pommes que j’ai mangée étaient bonnes.'], 'Avec « avoir », accord avec le COD placé avant (« que » = les pommes).'),
      X('Quelle phrase est correcte ?', 'Elles se sont lavé les mains.', ['Elles se sont lavées les mains.', 'Elles se sont lavés les mains.', 'Elles se sont lavée les mains.'], 'Le COD « les mains » est après le verbe : pas d’accord.'),
      X('Quelle phrase est correcte ?', 'Elles se sont parlé.', ['Elles se sont parlées.', 'Elles se sont parlés.', 'Elles se sont parlée.'], 'On parle « à » quelqu’un : « se » est COI, pas d’accord.'),
      X('Quelle phrase est correcte ?', 'Ils ont couru toute la journée.', ['Ils sont courus toute la journée.', 'Ils ont courus toute la journée.', 'Ils ont courrus toute la journée.'], '« Courir » se conjugue avec « avoir » ; pas de COD avant.', 2),
    ],
    vf: [
      V('Avec l’auxiliaire « être », le participe passé s’accorde avec le sujet.', true, 'Elles sont parties.', 2),
      V('« La lettre que j’ai écrit » est correct.', false, 'On écrit « écrite » : COD « que » placé avant.'),
      V('« Ils ont eu » ne prend jamais d’accord quand le COD est après.', true, 'Pas de COD avant le verbe : pas d’accord.'),
    ],
  },

  // ------------------------------------------------------------------ MATHS
  'math-nombres': {
    notion: 'Nombres (expert)',
    qcm: [
      X('Quel est le plus grand nombre ?', '0,8', ['0,75', '0,709', '0,79'], 'Compare chiffre par chiffre : 0,80 > 0,79 > 0,75 > 0,709.'),
      X('Combien y a-t-il de dixièmes dans 3,47 ?', '34', ['4', '3', '347'], '3,47 = 34 dixièmes et 7 centièmes.'),
      X('Arrondi de 12,456 au centième :', '12,46', ['12,45', '12,5', '12,4'], 'Le chiffre des millièmes (6) ≥ 5 : on arrondit au-dessus.'),
      X('Quel nombre est divisible par 9 ?', '2 853', ['2 854', '1 234', '4 001'], 'Somme des chiffres : 2 + 8 + 5 + 3 = 18, multiple de 9.'),
    ],
    vf: [
      V('Un nombre divisible par 2 et par 3 est divisible par 6.', true, '2 et 3 n’ont pas de diviseur commun autre que 1.'),
      V('0,5 et 0,50 sont deux nombres différents.', false, 'Le zéro final ne change pas la valeur.', 2),
      V('Le quotient de 7 par 3 est un nombre décimal.', false, '7 / 3 = 2,333… n’est pas décimal.'),
    ],
  },
  'math-fractions': {
    notion: 'Fractions (expert)',
    qcm: [
      X('Quelle fraction est la plus grande ?', '5/6', ['3/4', '7/10', '2/3'], 'Avec le dénominateur 60 : 50, 45, 42, 40.'),
      X('Les 3/4 d’une classe de 28 élèves sont demi-pensionnaires. Combien ?', '21', ['7', '24', '12'], '28 ÷ 4 × 3 = 21.'),
      X('Quelle fraction est égale à 0,125 ?', '1/8', ['1/4', '1/125', '12/5'], '1 ÷ 8 = 0,125.'),
      X('Après avoir dépensé 2/5 de son argent, il reste 30 €. Combien avait-on ?', '50 €', ['75 €', '12 €', '45 €'], 'Il reste 3/5 = 30 € ; 1/5 = 10 € ; 5/5 = 50 €.'),
    ],
    vf: [
      V('7/7 = 1.', true, 'Numérateur et dénominateur égaux.', 2),
      V('2/3 + 1/3 = 3/6.', false, '2/3 + 1/3 = 3/3 = 1 : on additionne les numérateurs.'),
      V('Multiplier le numérateur et le dénominateur par le même nombre ne change pas la fraction.', true, 'Fractions égales.'),
    ],
  },
  'math-proportionnalite': {
    notion: 'Proportionnalité (expert)',
    qcm: [
      X('Un article à 80 € est soldé à −25 %. Nouveau prix ?', '60 €', ['55 €', '20 €', '75 €'], '25 % de 80 = 20 ; 80 − 20 = 60 €.'),
      X('Un prix augmente de 10 % puis baisse de 10 %. Il revient…', 'en dessous du prix de départ', ['au prix de départ', 'au-dessus du prix de départ', 'à zéro'], '100 × 1,1 × 0,9 = 99.'),
      X('Sur une carte au 1/25 000, 4 cm représentent…', '1 km', ['100 m', '10 km', '25 km'], '4 × 25 000 = 100 000 cm = 1 km.'),
      X('3 cahiers coûtent 4,50 €. Combien coûtent 7 cahiers ?', '10,50 €', ['9 €', '12 €', '31,50 €'], 'Un cahier : 1,50 € ; × 7 = 10,50 €.'),
    ],
    vf: [
      V('L’âge et la taille d’un enfant sont proportionnels.', false, 'La taille ne double pas quand l’âge double.', 2),
      V('Le périmètre d’un carré est proportionnel à la longueur de son côté.', true, 'P = 4 × c.'),
      V('L’aire d’un carré est proportionnelle à la longueur de son côté.', false, 'A = c² : le côté double, l’aire est multipliée par 4.'),
    ],
  },
  'math-grandeurs': {
    notion: 'Grandeurs et mesures (expert)',
    qcm: [
      X('Combien de cm² dans 1 m² ?', '10 000', ['100', '1 000', '1 000 000'], '1 m² = 100 cm × 100 cm.'),
      X('Combien de litres dans 1 m³ ?', '1 000 L', ['100 L', '10 L', '10 000 L'], '1 dm³ = 1 L et 1 m³ = 1 000 dm³.'),
      X('Un film commence à 20 h 45 et dure 1 h 50. À quelle heure finit-il ?', '22 h 35', ['21 h 95', '22 h 95', '22 h 25'], '20 h 45 + 1 h = 21 h 45 ; + 50 min = 22 h 35.'),
      X('Aire d’un disque de rayon 10 cm (π ≈ 3,14) ?', '314 cm²', ['62,8 cm²', '31,4 cm²', '628 cm²'], 'A = π × r² = 3,14 × 100.'),
    ],
    vf: [
      V('1,5 h = 1 h 50 min.', false, '0,5 h = 30 min : 1,5 h = 1 h 30 min.', 2),
      V('Deux figures de même aire ont forcément le même périmètre.', false, 'Un carré 4 × 4 et un rectangle 2 × 8 : même aire, périmètres 16 et 20.'),
      V('1 hectare = 10 000 m².', true, 'Un carré de 100 m de côté.'),
    ],
  },
  'math-geometrie': {
    notion: 'Géométrie (expert)',
    qcm: [
      X('Dans un triangle, deux angles mesurent 50° et 70°. Le troisième mesure…', '60°', ['80°', '120°', '90°'], 'La somme des angles d’un triangle vaut 180°.'),
      X('Combien d’axes de symétrie possède un carré ?', '4', ['2', '1', '8'], '2 diagonales et 2 médiatrices des côtés.'),
      X('Un triangle a des côtés de 3 cm, 4 cm et 8 cm. Est-il constructible ?', 'non, car 3 + 4 < 8', ['oui', 'oui, il est rectangle', 'non, car 8 est pair'], 'Inégalité triangulaire : le plus grand côté doit être inférieur à la somme des deux autres.'),
      X('Le point d’intersection des médiatrices d’un triangle est le centre…', 'du cercle circonscrit', ['de gravité', 'du cercle inscrit', 'du carré'], 'Il est à égale distance des trois sommets.'),
    ],
    vf: [
      V('Un losange a toujours 4 angles droits.', false, 'Seulement si c’est un carré.', 2),
      V('Les diagonales d’un rectangle ont la même longueur.', true, 'Elles se coupent en leur milieu.'),
      V('Un parallélogramme possède toujours un axe de symétrie.', false, 'Il a un centre de symétrie, mais pas d’axe en général.'),
    ],
  },

  // ------------------------------------------------------------------ SCIENCES 6e
  'sci-matiere': {
    notion: 'États de la matière (expert)',
    qcm: [
      X('Pourquoi une bouteille d’eau pleine peut-elle éclater au congélateur ?', 'l’eau augmente de volume en se solidifiant', ['l’eau devient plus lourde', 'le plastique rétrécit', 'la glace produit un gaz'], 'Exception de l’eau : la glace est moins dense (elle flotte).'),
      X('Pendant l’ébullition de l’eau pure, la température…', 'reste constante (100 °C au niveau de la mer)', ['augmente sans cesse', 'diminue', 'oscille'], 'C’est un palier de changement d’état.'),
      X('La buée sur une vitre froide est due à…', 'la liquéfaction de la vapeur d’eau de l’air', ['la fusion de la vitre', 'la solidification de l’air', 'l’évaporation du verre'], 'La vapeur se refroidit au contact et devient liquide.'),
      X('L’eau bout à environ 70 °C au sommet de l’Everest car…', 'la pression de l’air y est plus faible', ['il y fait froid', 'l’eau y est plus salée', 'la gravité y est plus forte'], 'La température d’ébullition dépend de la pression.'),
    ],
    vf: [
      V('La masse de 1 kg de glace qui fond donne 1 kg d’eau liquide.', true, 'La masse se conserve.', 2),
      V('Le passage direct de l’état solide à l’état gazeux s’appelle la sublimation.', true, 'Ex. : la neige carbonique.'),
      V('Un gaz n’a pas de masse.', false, '1 L d’air pèse environ 1,2 g.'),
    ],
  },
  'sci-energie': {
    notion: 'Énergie (expert)',
    qcm: [
      X('Quelle est la chaîne d’énergie d’une centrale hydroélectrique ?', 'énergie de position de l’eau → mécanique (turbine) → électrique', ['chimique → thermique → lumineuse', 'électrique → mécanique → chimique', 'nucléaire → électrique'], 'L’eau qui tombe fait tourner une turbine reliée à un alternateur.'),
      X('Pourquoi une ampoule DEL est-elle plus économe qu’une ampoule à incandescence ?', 'elle perd beaucoup moins d’énergie sous forme de chaleur', ['elle n’utilise pas d’électricité', 'elle éclaire moins', 'elle est plus petite'], 'Le rendement lumineux est bien meilleur.'),
      X('Quelle source d’énergie est non renouvelable et n’émet pas de CO₂ en fonctionnement ?', 'l’uranium (nucléaire)', ['le charbon', 'le vent', 'le pétrole'], 'Elle produit en revanche des déchets radioactifs.'),
      X('Un panneau photovoltaïque convertit…', 'l’énergie lumineuse en énergie électrique', ['l’énergie thermique en énergie chimique', 'l’énergie électrique en lumière', 'le vent en électricité'], 'À ne pas confondre avec le panneau solaire thermique (chauffe-eau).'),
    ],
    vf: [
      V('Lors d’une conversion, une partie de l’énergie est souvent « perdue » sous forme de chaleur.', true, 'Aucun convertisseur n’a un rendement de 100 %.', 2),
      V('La biomasse est une source d’énergie renouvelable si la forêt est replantée.', true, 'Le bois repousse à l’échelle humaine.'),
      V('L’énergie peut être créée à partir de rien.', false, 'Elle se conserve : elle est seulement convertie.'),
    ],
  },
  'sci-vivant': {
    notion: 'Le vivant (expert)',
    qcm: [
      X('La chauve-souris est…', 'un mammifère', ['un oiseau', 'un insecte', 'un reptile'], 'Elle a des poils et allaite ses petits.'),
      X('La baleine respire…', 'avec des poumons, à la surface', ['avec des branchies', 'par la peau', 'avec des trachées'], 'C’est un mammifère marin.'),
      X('Le champignon est-il un végétal ?', 'non, il ne fait pas de photosynthèse', ['oui, c’est une plante', 'oui, car il est vert', 'non, c’est un animal'], 'Les champignons forment un groupe à part.'),
      X('Dans une chaîne alimentaire, que se passe-t-il si les prédateurs disparaissent ?', 'leurs proies se multiplient, ce qui peut épuiser les végétaux', ['rien ne change', 'les végétaux disparaissent d’abord', 'les proies disparaissent aussi'], 'Tous les maillons sont liés.'),
    ],
    vf: [
      V('L’araignée est un insecte.', false, 'Elle a 8 pattes : c’est un arachnide.', 2),
      V('Le têtard et la grenouille appartiennent à la même espèce.', true, 'C’est la métamorphose.'),
      V('Classer, c’est regrouper selon des attributs partagés, pas selon le milieu de vie.', true, 'La baleine et le requin vivent dans l’eau mais ne sont pas proches.'),
    ],
  },
  'sci-terre': {
    notion: 'La Terre dans l’Univers (expert)',
    qcm: [
      X('Pourquoi fait-il plus chaud en été dans l’hémisphère Nord ?', 'les rayons du Soleil arrivent plus verticalement et les jours sont plus longs', ['la Terre est plus proche du Soleil', 'le Soleil brille plus fort', 'la Lune réchauffe la Terre'], 'C’est dû à l’inclinaison de l’axe de la Terre.'),
      X('Quand c’est l’été en France, en Australie c’est…', 'l’hiver', ['l’été aussi', 'le printemps', 'la saison des pluies'], 'Les saisons sont inversées entre les deux hémisphères.'),
      X('Combien de temps la lumière du Soleil met-elle pour atteindre la Terre ?', 'environ 8 minutes', ['1 seconde', '1 jour', '1 an'], 'Distance ≈ 150 millions de km.'),
      X('Quelle planète est la plus grande du système solaire ?', 'Jupiter', ['Saturne', 'la Terre', 'Neptune'], 'Une planète géante gazeuse.'),
    ],
    vf: [
      V('Le Soleil tourne autour de la Terre.', false, 'C’est la Terre qui tourne autour du Soleil.', 2),
      V('La Lune met environ 29,5 jours pour présenter les mêmes phases.', true, 'C’est le mois lunaire.'),
      V('Une étoile filante est une étoile qui tombe.', false, 'C’est une poussière qui brûle dans l’atmosphère.'),
    ],
  },
  'sci-techno': {
    notion: 'Technologie (expert)',
    qcm: [
      X('Pourquoi le manche d’une casserole est-il souvent en bois ou en plastique ?', 'ce sont de mauvais conducteurs thermiques', ['ils sont plus lourds', 'ils conduisent l’électricité', 'ils fondent moins que le métal'], 'On ne se brûle pas.'),
      X('Quel matériau est à la fois recyclable et conducteur ?', 'l’aluminium', ['le bois', 'le verre', 'le polystyrène'], 'Canettes en aluminium.'),
      X('Le cahier des charges d’un objet indique…', 'les fonctions et contraintes que l’objet doit respecter', ['son prix de vente seulement', 'la couleur du carton', 'le nom de l’inventeur'], 'Il précise le besoin auquel répondre.'),
      X('Dans un circuit, un fusible sert à…', 'couper le courant en cas d’intensité trop forte', ['augmenter la tension', 'éclairer', 'stocker l’énergie'], 'Il protège le circuit.'),
    ],
    vf: [
      V('La fonction d’usage d’un vélo est de « se déplacer ».', true, 'Elle répond à la question « À quoi sert-il ? ».', 2),
      V('Le verre conduit l’électricité.', false, 'C’est un isolant.'),
      V('Un objet technique peut évoluer au cours du temps pour répondre au même besoin.', true, 'Du téléphone fixe au smartphone.'),
    ],
  },

  // ------------------------------------------------------------------ HISTOIRE-GÉO
  'hg-prehistoire': {
    notion: 'Préhistoire (expert)',
    qcm: [
      X('Quelle grotte ornée, découverte en 1994, a des peintures d’environ 36 000 ans ?', 'la grotte Chauvet', ['la grotte de Lascaux', 'la grotte de Niaux', 'la grotte Cosquer'], 'Lascaux est plus récente (environ 18 000 ans).'),
      X('Quelle révolution marque le passage au Néolithique ?', 'l’agriculture et l’élevage', ['l’invention de l’écriture', 'la maîtrise du feu', 'la fabrication de bifaces'], 'Les humains deviennent sédentaires.'),
      X('Où sont apparues les premières formes d’écriture ?', 'en Mésopotamie', ['en Gaule', 'en Chine uniquement', 'en Amérique'], 'Vers 3300 av. J.-C., écriture cunéiforme.'),
      X('À quoi servaient probablement les mégalithes comme Carnac ?', 'à des rituels collectifs et à marquer le territoire', ['à habiter', 'à stocker le grain', 'à se défendre'], 'Leurs fonctions exactes restent discutées.'),
    ],
    vf: [
      V('Homo sapiens est apparu en Europe.', false, 'Il est apparu en Afrique il y a environ 300 000 ans.', 2),
      V('La domestication du feu date du Paléolithique.', true, 'Il y a environ 400 000 ans.'),
      V('Néandertal a cohabité avec Homo sapiens.', true, 'En Europe, jusqu’à il y a environ 40 000 ans.'),
    ],
  },
  'hg-antiquite': {
    notion: 'Antiquité (expert)',
    qcm: [
      X('Qui était exclu de la citoyenneté à Athènes ?', 'les femmes, les esclaves et les métèques', ['les soldats', 'les paysans', 'les marins'], 'La démocratie athénienne était limitée.'),
      X('Quel était le rôle de l’Ecclésia ?', 'l’assemblée des citoyens qui vote les lois', ['un temple', 'un tribunal militaire', 'un marché'], 'Elle se réunissait sur la colline de la Pnyx.'),
      X('Les jeux d’Olympie étaient organisés en l’honneur de…', 'Zeus', ['Athéna', 'Poséidon', 'Apollon'], 'Tous les 4 ans, à partir de 776 av. J.-C.'),
      X('Quelle cité grecque était célèbre pour son éducation militaire ?', 'Sparte', ['Athènes', 'Corinthe', 'Delphes'], 'Les jeunes Spartiates étaient formés au combat.'),
    ],
    vf: [
      V('Homère est l’auteur de l’Iliade et l’Odyssée.', true, 'Récits mythologiques fondateurs.', 2),
      V('Les Grecs formaient un seul État unifié.', false, 'Ils vivaient dans des cités indépendantes.'),
      V('La Bible hébraïque rassemble les textes sacrés du judaïsme.', true, 'Elle raconte l’histoire du peuple hébreu.'),
    ],
  },
  'hg-empire-romain': {
    notion: 'Empire romain (expert)',
    qcm: [
      X('Qui fut le premier empereur romain ?', 'Auguste (Octave)', ['Jules César', 'Néron', 'Constantin'], 'En 27 av. J.-C. ; César n’a jamais été empereur.'),
      X('Quel empereur se convertit au christianisme ?', 'Constantin', ['Auguste', 'Caracalla', 'Trajan'], 'Édit de Milan en 313 : liberté de culte.'),
      X('Qu’est-ce que la romanisation ?', 'l’adoption du mode de vie romain par les peuples conquis', ['la destruction des villes conquises', 'l’invasion de Rome', 'l’élection des empereurs'], 'Latin, thermes, droit romain, citoyenneté…'),
      X('Quel empereur fait du christianisme la religion officielle de l’Empire en 392 ?', 'Théodose', ['Constantin', 'Auguste', 'Hadrien'], 'Les cultes païens sont alors interdits.'),
    ],
    vf: [
      V('En 212, Caracalla donne la citoyenneté à tous les hommes libres de l’Empire.', true, 'L’édit de Caracalla.', 2),
      V('Les chrétiens n’ont jamais été persécutés dans l’Empire romain.', false, 'Ils l’ont été, notamment aux IIIe et début IVe siècles.'),
      V('Vercingétorix a vaincu César à Alésia.', false, 'C’est César qui l’emporte en 52 av. J.-C.'),
    ],
  },
  'hg-reperes': {
    notion: 'Repères géographiques (expert)',
    qcm: [
      X('Quel est le plus long fleuve d’Afrique ?', 'le Nil', ['le Congo', 'le Niger', 'le Zambèze'], 'Environ 6 650 km.'),
      X('Quel pays est le plus peuplé du monde (2024) ?', 'l’Inde', ['la Chine', 'les États-Unis', 'l’Indonésie'], 'L’Inde a dépassé la Chine en 2023.'),
      X('Le méridien de Greenwich est…', 'le méridien de référence, de longitude 0°', ['l’équateur', 'un tropique', 'le cercle polaire'], 'Il passe par Londres.'),
      X('Quel océan borde la côte ouest de l’Amérique du Sud ?', 'l’océan Pacifique', ['l’océan Atlantique', 'l’océan Indien', 'l’océan Arctique'], 'Chili, Pérou…'),
    ],
    vf: [
      V('Le mont Blanc est le plus haut sommet d’Europe occidentale.', true, 'Environ 4 806 m.', 2),
      V('La latitude se mesure par rapport au méridien de Greenwich.', false, 'La latitude se mesure par rapport à l’équateur ; la longitude par rapport à Greenwich.'),
      V('L’Antarctique est un continent.', true, 'Recouvert d’une épaisse calotte de glace.'),
    ],
  },
  'hg-habiter': {
    notion: 'Habiter le monde (expert)',
    qcm: [
      X('Qu’est-ce que l’étalement urbain ?', 'l’extension des villes sur les espaces ruraux voisins', ['la construction de gratte-ciel', 'la baisse de population', 'le retour à la campagne'], 'Il consomme des terres agricoles.'),
      X('Qu’est-ce qu’une mégapole ?', 'une ville de plus de 10 millions d’habitants', ['une petite ville', 'un village', 'une capitale'], 'Tokyo, Delhi, Shanghai…'),
      X('Pourquoi les littoraux sont-ils attractifs ?', 'tourisme, commerce maritime et activités portuaires', ['ils sont toujours peu peuplés', 'il n’y a jamais de risques', 'ils sont froids'], 'Ils concentrent hommes et activités, mais sont exposés aux risques.'),
      X('Un espace de faible densité est…', 'un espace où vivent peu d’habitants par km²', ['un espace très peuplé', 'une métropole', 'un quartier d’affaires'], 'Déserts, montagnes, campagnes isolées.'),
    ],
    vf: [
      V('Plus de la moitié de l’humanité vit en ville.', true, 'Depuis 2007 environ.', 2),
      V('Les bidonvilles n’existent que dans les pays riches.', false, 'Ils sont surtout présents dans les pays en développement.'),
      V('Les littoraux sont exposés à l’érosion et à la montée des eaux.', true, 'Le changement climatique accentue ces risques.'),
    ],
  },
  '5e-moyen-age': {
    notion: 'Moyen Âge (expert)',
    qcm: [
      X('Qu’est-ce que la seigneurie ?', 'le territoire dominé par un seigneur, où il exerce son pouvoir sur les paysans', ['une église', 'une ville libre', 'un marché'], 'Les paysans lui doivent redevances et corvées.'),
      X('En quelle année Charlemagne est-il couronné empereur ?', '800', ['732', '987', '1066'], 'À Rome, par le pape.'),
      X('Que désigne l’Hégire (622) ?', 'le départ de Mahomet de La Mecque pour Médine', ['la naissance de Mahomet', 'la prise de Jérusalem', 'la construction de la Kaaba'], 'Début du calendrier musulman.'),
      X('Qu’est-ce que la dîme ?', 'un impôt versé à l’Église', ['un impôt versé au roi', 'une fête religieuse', 'un outil agricole'], 'Environ un dixième des récoltes.'),
    ],
    vf: [
      V('Les croisades ont débuté à la fin du XIe siècle.', true, 'Appel d’Urbain II en 1095.', 2),
      V('Un vassal prête hommage à son seigneur, qui lui donne un fief.', true, 'C’est le lien féodo-vassalique.'),
      V('Hugues Capet fonde la dynastie des Carolingiens.', false, 'Il fonde la dynastie des Capétiens en 987.'),
    ],
  },
  'hg-renaissance': {
    notion: 'Renaissance (expert)',
    qcm: [
      X('Qui a réalisé le premier tour du monde (achevé en 1522) ?', 'l’expédition de Magellan, terminée par Elcano', ['Christophe Colomb', 'Vasco de Gama', 'Jacques Cartier'], 'Magellan meurt aux Philippines en 1521.'),
      X('Quelle théorie Copernic défend-il ?', 'l’héliocentrisme', ['le géocentrisme', 'l’évolution', 'la gravitation'], 'La Terre tourne autour du Soleil.'),
      X('Qu’est-ce que l’humanisme ?', 'un mouvement qui place l’Homme et le savoir antique au centre', ['une religion', 'un style militaire', 'une technique agricole'], 'Érasme, Rabelais, Montaigne.'),
      X('Quel édit met fin aux guerres de Religion en France en 1598 ?', 'l’édit de Nantes', ['l’édit de Milan', 'l’édit de Villers-Cotterêts', 'le concordat'], 'Henri IV accorde la liberté de culte aux protestants.'),
    ],
    vf: [
      V('L’imprimerie de Gutenberg a favorisé la diffusion des idées de la Réforme.', true, 'Les textes circulent beaucoup plus vite.', 2),
      V('La Renaissance artistique est née en Angleterre.', false, 'Elle est née en Italie.'),
      V('Le massacre de la Saint-Barthélemy a eu lieu en 1572.', true, 'Des milliers de protestants sont tués.'),
    ],
  },
  'hg-revolution': {
    notion: 'Révolution et Empire (expert)',
    qcm: [
      X('Que proclame la nuit du 4 août 1789 ?', 'l’abolition des privilèges', ['la République', 'la mort du roi', 'le sacre de Napoléon'], 'Fin de la société d’ordres.'),
      X('Quand la Ire République est-elle proclamée ?', 'le 21-22 septembre 1792', ['le 14 juillet 1789', 'le 21 janvier 1793', 'le 2 décembre 1804'], 'Après la chute de la monarchie le 10 août 1792.'),
      X('Qu’est-ce que la Terreur (1793-1794) ?', 'une période de répression contre les ennemis supposés de la Révolution', ['une guerre contre l’Angleterre', 'une fête nationale', 'le règne de Napoléon'], 'Robespierre et le Comité de salut public.'),
      X('Quelle œuvre de Napoléon unifie le droit français en 1804 ?', 'le Code civil', ['la Déclaration des droits de l’homme', 'la Constitution de 1791', 'le Concordat'], 'Il existe encore aujourd’hui.'),
    ],
    vf: [
      V('Louis XVI est exécuté en janvier 1793.', true, 'Le 21 janvier 1793.', 2),
      V('La Déclaration des droits de l’homme et du citoyen date de 1804.', false, 'Elle date du 26 août 1789.'),
      V('Napoléon est battu définitivement à Waterloo en 1815.', true, 'Il est exilé à Sainte-Hélène.'),
    ],
  },
  'hg-guerre14': {
    notion: 'Première Guerre mondiale (expert)',
    qcm: [
      X('Quelles alliances s’affrontent en 1914 ?', 'la Triple-Entente contre la Triple-Alliance', ['l’OTAN contre le pacte de Varsovie', 'l’Axe contre les Alliés', 'Rome contre Carthage'], 'France, Royaume-Uni, Russie contre Allemagne, Autriche-Hongrie (Italie à part).'),
      X('Quelle bataille de 1916 symbolise l’enfer des tranchées pour la France ?', 'Verdun', ['la Marne', 'Stalingrad', 'Normandie'], 'Environ 300 000 morts en dix mois.'),
      X('Quel génocide a lieu pendant la guerre (1915-1916) ?', 'le génocide des Arméniens', ['la Shoah', 'le génocide des Tutsi', 'aucun'], 'Perpétré par le gouvernement de l’Empire ottoman.'),
      X('Quel traité impose de lourdes conditions à l’Allemagne en 1919 ?', 'le traité de Versailles', ['le traité de Rome', 'le traité de Brest-Litovsk', 'le traité de Tordesillas'], 'Réparations, perte de territoires, armée limitée.'),
    ],
    vf: [
      V('L’armistice est signé le 11 novembre 1918.', true, 'À Rethondes.', 2),
      V('La guerre de 1914-1918 n’a concerné que les soldats.', false, 'C’est une guerre totale : toute la société est mobilisée.'),
      V('Les États-Unis entrent en guerre en 1917.', true, 'Aux côtés de l’Entente.'),
    ],
  },
  'hg-guerre39': {
    notion: 'Seconde Guerre mondiale (expert)',
    qcm: [
      X('Quelle bataille marque un tournant à l’Est en 1942-1943 ?', 'Stalingrad', ['Verdun', 'Dunkerque', 'Midway'], 'Première grande défaite de l’armée allemande.'),
      X('Que s’est-il passé le 18 juin 1940 ?', 'l’appel du général de Gaulle à la résistance', ['le débarquement de Normandie', 'la capitulation allemande', 'l’entrée en guerre des États-Unis'], 'Depuis Londres, sur la BBC.'),
      X('Quel était le centre de mise à mort le plus meurtrier de la Shoah ?', 'Auschwitz-Birkenau', ['Drancy', 'Dachau', 'Vel’ d’Hiv'], 'Environ 1,1 million de morts.'),
      X('Quel événement provoque l’entrée en guerre des États-Unis ?', 'l’attaque japonaise de Pearl Harbor (décembre 1941)', ['l’invasion de la Pologne', 'le débarquement en Normandie', 'la bataille d’Angleterre'], 'Le 7 décembre 1941.'),
    ],
    vf: [
      V('Le régime de Vichy a collaboré avec l’Allemagne nazie.', true, 'Y compris dans la déportation des Juifs.', 2),
      V('La guerre se termine en Europe le 8 mai 1945.', true, 'Capitulation de l’Allemagne.'),
      V('Le débarquement de Normandie a eu lieu en 1942.', false, 'Le 6 juin 1944.'),
    ],
  },
  'hg-guerre-froide': {
    notion: 'Guerre froide (expert)',
    qcm: [
      X('Quelle crise de 1962 met le monde au bord de la guerre nucléaire ?', 'la crise de Cuba', ['le blocus de Berlin', 'la guerre de Corée', 'la chute du mur'], 'Des missiles soviétiques sont installés à Cuba.'),
      X('Quelle alliance militaire réunit les pays du bloc de l’Est en 1955 ?', 'le pacte de Varsovie', ['l’OTAN', 'l’ONU', 'la CEE'], 'Réponse à l’entrée de la RFA dans l’OTAN.'),
      X('En quelle année l’URSS disparaît-elle ?', '1991', ['1989', '1945', '1962'], 'Le mur de Berlin tombe en 1989, l’URSS en décembre 1991.'),
      X('Pourquoi parle-t-on de guerre « froide » ?', 'les deux Grands ne s’affrontent jamais directement', ['elle a lieu en hiver', 'elle se déroule en Sibérie', 'il n’y a eu aucun mort'], 'Ils s’opposent par des conflits indirects et la dissuasion.'),
    ],
    vf: [
      V('Le mur de Berlin a été construit en 1961.', true, 'Pour empêcher les fuites vers l’Ouest.', 2),
      V('La guerre du Vietnam est un conflit périphérique de la guerre froide.', true, 'Les États-Unis y combattent le Nord communiste.'),
      V('Le plan Marshall était une aide soviétique.', false, 'C’est une aide américaine à l’Europe (1947).'),
    ],
  },

  // ------------------------------------------------------------------ ANGLAIS
  'ang-vocabulaire': {
    notion: 'Vocabulary (expert)',
    qcm: [
      X('What is the English for « une bibliothèque » (où on emprunte des livres) ?', 'a library', ['a bookshop', 'a librairy', 'a bookcase'], 'Faux ami : « librairie » = bookshop.'),
      X('« Actually » signifie…', 'en fait', ['actuellement', 'activement', 'exactement'], 'Faux ami : « actuellement » = currently / nowadays.'),
      X('Choose the odd one out:', 'carrot', ['knife', 'fork', 'spoon'], 'Carrot is a vegetable; the others are cutlery.'),
      X('« Sensible » en anglais signifie…', 'raisonnable', ['sensible (émotif)', 'sensationnel', 'sensuel'], 'Faux ami : « sensible » (FR) = sensitive.'),
    ],
    vf: [
      V('« Eventually » means « éventuellement ».', false, 'It means « finalement ».', 2),
      V('The plural of « child » is « children ».', true, 'Irregular plural.'),
      V('The plural of « mouse » is « mouses ».', false, 'It is « mice ».'),
    ],
  },
  'ang-nombres': {
    notion: 'Numbers and dates (expert)',
    qcm: [
      X('How do you write 1 999 in English words?', 'one thousand nine hundred and ninety-nine', ['one thousand nine hundreds ninety-nine', 'nineteen ninety-nine hundred', 'one thousand ninety-nine'], 'British English adds « and » before the tens.'),
      X('What is the ordinal form of « twelve »?', 'twelfth', ['twelveth', 'twelvth', 'twelfeth'], 'Irregular spelling.'),
      X('How do you say « le 3 mai » in English?', 'the third of May (May 3rd)', ['the three of May', 'May the three', 'the thirdth of May'], 'We use ordinal numbers for dates.'),
      X('What time is 7:45?', 'a quarter to eight', ['a quarter past seven', 'half past seven', 'seven to a quarter'], '15 minutes before eight.'),
    ],
    vf: [
      V('« Fourteen » means 40.', false, 'Fourteen = 14 ; forty = 40.', 2),
      V('In English, months and days start with a capital letter.', true, 'Monday, January…'),
      V('« Twenty-first » is the ordinal of 21.', true, '21st.'),
    ],
  },
  'ang-grammaire': {
    notion: 'Grammar (expert)',
    qcm: [
      X('Choose the correct sentence:', 'She doesn’t like coffee.', ['She don’t like coffee.', 'She doesn’t likes coffee.', 'She not like coffee.'], 'Third person: doesn’t + base verb.'),
      X('Choose the correct sentence:', 'I have lived here for five years.', ['I live here since five years.', 'I am living here since five years.', 'I lived here for five years until now.'], 'Present perfect + for for an action that continues.'),
      X('Choose the correct form: « He is … than his brother. »', 'taller', ['more tall', 'tallest', 'the taller'], 'Short adjectives: -er than.'),
      X('Choose the correct form: « This is the … film I’ve ever seen. »', 'best', ['better', 'goodest', 'most good'], 'Irregular superlative of « good ».'),
    ],
    vf: [
      V('« Can » is followed by « to » : « I can to swim ».', false, 'Modal verbs are followed by the base verb: I can swim.', 2),
      V('We say « There are some apples » but « Are there any apples? ».', true, '« Any » in questions and negatives.'),
      V('« Much » is used with countable nouns.', false, '« Many » with countable, « much » with uncountable.'),
    ],
  },
  '5e-preterit': {
    notion: 'Simple past (expert)',
    qcm: [
      X('Simple past of « bring »:', 'brought', ['bringed', 'brang', 'brung'], 'Irregular verb: bring – brought – brought.'),
      X('Simple past of « teach »:', 'taught', ['teached', 'thought', 'tought'], 'Teach – taught ; think – thought.'),
      X('Choose the correct sentence:', 'Did you see him yesterday?', ['Did you saw him yesterday?', 'Do you saw him yesterday?', 'Saw you him yesterday?'], 'Did + base verb.'),
      X('Simple past of « catch »:', 'caught', ['catched', 'cought', 'catch'], 'Irregular verb.'),
    ],
    vf: [
      V('« He didn’t went » is correct.', false, 'After didn’t: base verb → he didn’t go.', 2),
      V('The simple past of « stop » is « stopped ».', true, 'Consonant doubled after a short vowel.'),
      V('The simple past of « study » is « studied ».', true, 'Consonant + y → -ied.'),
    ],
  },

  // ------------------------------------------------------------------ SVT
  'svt6-nutrition': {
    notion: 'Nutrition (expert)',
    qcm: [
      X('De quoi une plante verte a-t-elle besoin pour produire sa matière ?', 'lumière, eau, sels minéraux et dioxyde de carbone', ['uniquement de terre', 'de sucre et de dioxygène', 'd’engrais seulement'], 'C’est la photosynthèse.'),
      X('Que rejette une plante lors de la photosynthèse ?', 'du dioxygène', ['du dioxyde de carbone', 'de l’azote', 'de la vapeur de sucre'], 'Elle absorbe du CO₂ et rejette du O₂.'),
      X('Qu’est-ce qu’un décomposeur ?', 'un être vivant qui transforme la matière morte en sels minéraux', ['un herbivore', 'un prédateur', 'une plante'], 'Champignons, bactéries, vers de terre.'),
      X('Pourquoi un réseau trophique est-il plus réaliste qu’une chaîne alimentaire ?', 'un être vivant mange et est mangé par plusieurs espèces', ['il est plus court', 'il n’a pas de producteur', 'il ne concerne que les animaux'], 'Les chaînes s’entrecroisent.'),
    ],
    vf: [
      V('Les plantes respirent aussi, de jour comme de nuit.', true, 'Elles consomment du O₂ ; le jour, la photosynthèse domine.', 2),
      V('Le lion est un producteur.', false, 'C’est un consommateur (carnivore).'),
      V('Seule une petite partie de la matière mangée sert à fabriquer la matière du consommateur.', true, 'Le reste est perdu (respiration, déchets).'),
    ],
  },
  'svt5-respiration': {
    notion: 'Respiration et circulation (expert)',
    qcm: [
      X('Dans quelle partie du cœur arrive le sang venant des poumons ?', 'l’oreillette gauche', ['le ventricule droit', 'l’oreillette droite', 'l’aorte'], 'Les veines pulmonaires y ramènent le sang riche en O₂.'),
      X('Pourquoi les alvéoles favorisent-elles les échanges gazeux ?', 'leur surface est immense et leur paroi très fine', ['elles sont épaisses', 'elles contiennent du sang', 'elles sont peu nombreuses'], 'Environ 100 m² au total.'),
      X('Quel gaz les muscles rejettent-ils dans le sang ?', 'le dioxyde de carbone', ['le dioxygène', 'l’azote', 'l’hélium'], 'Il est éliminé par les poumons.'),
      X('Le ventricule gauche envoie le sang…', 'vers tous les organes par l’aorte', ['vers les poumons', 'vers l’oreillette droite', 'vers le foie seulement'], 'Le ventricule droit l’envoie vers les poumons.'),
    ],
    vf: [
      V('Le sang circule en circuit fermé dans les vaisseaux.', true, 'Découverte de William Harvey (1628).', 2),
      V('Les veines transportent toujours du sang pauvre en dioxygène.', false, 'Les veines pulmonaires transportent du sang riche en dioxygène.'),
      V('Le monoxyde de carbone de la fumée de cigarette prend la place du dioxygène dans le sang.', true, 'Il se fixe sur l’hémoglobine.'),
    ],
  },
  'svt4-geologie': {
    notion: 'Géologie (expert)',
    qcm: [
      X('Qu’est-ce que l’épicentre d’un séisme ?', 'le point de la surface situé à la verticale du foyer', ['le point de rupture en profondeur', 'le sommet du volcan', 'la plus grande vague'], 'Le foyer est en profondeur.'),
      X('Quel type d’éruption produit des nuées ardentes ?', 'une éruption explosive (magma visqueux)', ['une éruption effusive', 'un geyser', 'un séisme'], 'Le magma riche en gaz et visqueux explose.'),
      X('Que mesure l’échelle de magnitude (Richter) ?', 'l’énergie libérée par un séisme', ['les dégâts causés', 'la durée du séisme', 'le nombre de victimes'], 'L’intensité (échelle EMS) mesure les effets.'),
      X('Où se forment la plupart des séismes et volcans ?', 'aux frontières des plaques', ['au centre des plaques', 'uniquement dans les océans', 'aux pôles'], 'Là où les plaques s’écartent, se rapprochent ou coulissent.'),
    ],
    vf: [
      V('On sait prévoir précisément la date d’un séisme.', false, 'On ne peut que prévenir (construction, alerte).', 2),
      V('Les plaques lithosphériques se déplacent de quelques centimètres par an.', true, 'À peu près la vitesse de pousse des ongles.'),
      V('Le magma d’un volcan effusif est fluide.', true, 'Il forme des coulées de lave.'),
    ],
  },
  'svt4-nerveux': {
    notion: 'Système nerveux (expert)',
    qcm: [
      X('Quel est le rôle de la moelle épinière dans un réflexe ?', 'elle est le centre nerveux qui commande la réponse', ['elle capte la stimulation', 'elle contracte le muscle', 'elle n’intervient pas'], 'Le cerveau n’intervient pas dans le réflexe médullaire.'),
      X('Par quoi les neurones communiquent-ils entre eux ?', 'par des synapses, grâce à des neurotransmetteurs', ['par le sang', 'par des os', 'par des hormones uniquement'], 'Message chimique entre deux neurones.'),
      X('Comment certaines drogues perturbent-elles le cerveau ?', 'elles modifient le fonctionnement des synapses', ['elles détruisent les os', 'elles bouchent les veines', 'elles n’agissent pas sur le cerveau'], 'D’où les risques de dépendance.'),
      X('Quel est le bon trajet d’un message nerveux volontaire ?', 'récepteur → nerf sensitif → cerveau → nerf moteur → muscle', ['muscle → cerveau → récepteur', 'cerveau → récepteur → muscle', 'nerf moteur → récepteur → cerveau'], 'Le cerveau analyse puis commande.'),
    ],
    vf: [
      V('Le manque de sommeil diminue la mémoire et l’attention.', true, 'Le sommeil consolide les apprentissages.', 2),
      V('Un réflexe est toujours volontaire.', false, 'Il est automatique et involontaire.'),
      V('L’alcool ralentit le temps de réaction.', true, 'C’est pourquoi il est dangereux au volant.'),
    ],
  },
  'svt3-immunite': {
    notion: 'Immunité (expert)',
    qcm: [
      X('Quel est le rôle des anticorps ?', 'neutraliser un antigène précis', ['manger tous les microbes', 'fabriquer du sang', 'transporter le dioxygène'], 'Ils sont produits par les lymphocytes B.'),
      X('Pourquoi les antibiotiques sont-ils inefficaces contre la grippe ?', 'la grippe est causée par un virus', ['la grippe est une bactérie résistante', 'ils sont trop faibles', 'la grippe n’est pas une maladie'], 'Les antibiotiques n’agissent que sur les bactéries.'),
      X('Qu’est-ce que la phagocytose ?', 'l’ingestion et la digestion d’un microbe par une cellule', ['la fabrication d’anticorps', 'la multiplication d’un virus', 'une vaccination'], 'Réalisée par les phagocytes (réaction rapide).'),
      X('Pourquoi un mauvais usage des antibiotiques est-il dangereux ?', 'il favorise l’apparition de bactéries résistantes', ['il rend les virus plus forts', 'il détruit les anticorps', 'il donne la grippe'], '« Les antibiotiques, c’est pas automatique. »'),
    ],
    vf: [
      V('Les lymphocytes T peuvent détruire des cellules infectées.', true, 'Lymphocytes T cytotoxiques.', 2),
      V('Un vaccin contient un microbe dangereux et actif.', false, 'Il contient un microbe atténué, tué, ou un fragment.'),
      V('La mémoire immunitaire permet une réponse plus rapide lors d’un second contact.', true, 'C’est le principe de la vaccination.'),
    ],
  },
  'svt3-ecosystemes': {
    notion: 'Écosystèmes (expert)',
    qcm: [
      X('Qu’est-ce qu’une symbiose ?', 'une association durable bénéfique aux deux partenaires', ['une relation de prédation', 'une compétition', 'un parasitisme'], 'Ex. : le lichen (algue + champignon).'),
      X('Quel est l’effet d’une espèce invasive ?', 'elle peut éliminer des espèces locales', ['elle augmente toujours la biodiversité', 'elle n’a aucun effet', 'elle disparaît vite'], 'Ex. : le frelon asiatique.'),
      X('Le parasitisme est une relation où…', 'un organisme vit aux dépens d’un autre', ['les deux en profitent', 'les deux souffrent', 'aucun n’est concerné'], 'Ex. : la tique sur un chien.'),
      X('Pourquoi les haies sont-elles utiles en agriculture ?', 'elles abritent des auxiliaires et limitent l’érosion', ['elles empêchent la pluie', 'elles appauvrissent le sol', 'elles attirent les nuisibles uniquement'], 'Elles favorisent la biodiversité.'),
    ],
    vf: [
      V('Le pétrole est une ressource renouvelable.', false, 'Il met des millions d’années à se former.', 2),
      V('La fragmentation des habitats menace la biodiversité.', true, 'Les populations isolées s’affaiblissent.'),
      V('Les pollinisateurs sont indispensables à de nombreuses cultures.', true, 'Abeilles, papillons…'),
    ],
  },
  'svt-cellule': {
    notion: 'La cellule (expert)',
    qcm: [
      X('Quel organite est le siège de la respiration cellulaire ?', 'la mitochondrie', ['le chloroplaste', 'le noyau', 'la paroi'], 'Elle produit l’énergie utilisable par la cellule.'),
      X('Quel organite réalise la photosynthèse ?', 'le chloroplaste', ['la mitochondrie', 'le ribosome', 'la vacuole'], 'Il contient la chlorophylle.'),
      X('Qu’est-ce qui distingue une cellule végétale d’une cellule animale ?', 'la paroi, les chloroplastes et une grande vacuole', ['la présence d’un noyau', 'la membrane plasmique', 'le cytoplasme'], 'Les cellules animales n’ont ni paroi ni chloroplastes.'),
      X('Une bactérie est une cellule…', 'procaryote (sans noyau)', ['eucaryote', 'végétale', 'animale'], 'Son ADN est libre dans le cytoplasme.'),
    ],
    vf: [
      V('Toutes les cellules possèdent une membrane plasmique.', true, 'Elle délimite la cellule.', 2),
      V('Une cellule mesure en général quelques millimètres.', false, 'Plutôt de 1 à 100 µm.'),
      V('Les levures sont des organismes unicellulaires eucaryotes.', true, 'Ce sont des champignons.'),
    ],
  },
  'svt-biodiversite': {
    notion: 'Biodiversité et évolution (expert)',
    qcm: [
      X('Qu’est-ce que la dérive génétique ?', 'la variation aléatoire des fréquences des allèles, forte dans les petites populations', ['la sélection des plus forts', 'une mutation provoquée', 'la migration des continents'], 'Elle ne dépend pas de l’avantage procuré.'),
      X('Comment estimer l’effectif d’une population par capture-marquage-recapture ?', 'N = (nombre marqués × nombre recapturés) / nombre de marqués recapturés', ['on compte tous les individus', 'on multiplie par deux le nombre capturé', 'on observe une seule fois'], 'Méthode statistique de Lincoln-Petersen.'),
      X('Pourquoi des phalènes sombres ont-elles proliféré pendant la révolution industrielle ?', 'elles étaient moins visibles des prédateurs sur les troncs noircis', ['elles mangeaient la suie', 'la pollution les a rendues sombres', 'elles étaient plus grosses'], 'Exemple classique de sélection naturelle.'),
      X('Qu’est-ce qu’une espèce selon le critère biologique ?', 'des individus interféconds dont la descendance est fertile', ['des individus qui se ressemblent', 'des animaux d’une même région', 'des individus de même couleur'], 'Le mulet (âne × jument) est stérile.'),
    ],
    vf: [
      V('Les mutations sont orientées vers un besoin de l’organisme.', false, 'Elles sont aléatoires.', 2),
      V('La sélection naturelle agit sur la diversité déjà présente.', true, 'Elle trie les variants existants.'),
      V('Les corridors écologiques réduisent l’isolement des populations.', true, 'Ils limitent la dérive génétique.'),
    ],
  },
  'svt-genetique': {
    notion: 'Génétique (expert)',
    qcm: [
      X('Le brin complémentaire de ATGCCA est…', 'TACGGT', ['ATGCCA', 'UACGGU', 'TAGCCT'], 'A s’apparie avec T, G avec C.'),
      X('Pourquoi dit-on que la réplication est semi-conservative ?', 'chaque nouvelle molécule contient un brin ancien et un brin nouveau', ['l’ADN est copié à moitié', 'un seul brin est copié', 'la moitié des gènes disparaît'], 'Démontré par Meselson et Stahl.'),
      X('Une mutation dans une cellule de la peau…', 'n’est pas transmise aux descendants', ['est toujours transmise', 'touche tous les organes', 'change l’espèce'], 'Seules les mutations des cellules germinales se transmettent.'),
      X('Quel facteur augmente la fréquence des mutations ?', 'les rayons UV', ['l’eau', 'le sommeil', 'le sport'], 'Les UV sont mutagènes : d’où le risque de cancer de la peau.'),
    ],
    vf: [
      V('La mitose produit deux cellules génétiquement identiques.', true, 'Même nombre et même information génétique.', 2),
      V('Une substitution d’un nucléotide change toujours la protéine.', false, 'Le code génétique est redondant : certaines mutations sont silencieuses.'),
      V('L’ADN est formé de nucléotides contenant A, T, G ou C.', true, 'Ce sont les quatre bases.'),
    ],
  },
  'svt-meiose': {
    notion: 'Méiose (expert)',
    qcm: [
      X('Chez l’humain (2n = 46), combien de chromosomes dans un gamète ?', '23', ['46', '92', '12'], 'Le gamète est haploïde.'),
      X('Combien de combinaisons de chromosomes un humain peut-il produire par brassage interchromosomique seul ?', '2²³ (environ 8 millions)', ['23', '46', '2 × 23'], 'Chaque paire se répartit au hasard.'),
      X('Quand a lieu le brassage intrachromosomique ?', 'en prophase I, par crossing-over', ['en anaphase II', 'pendant la fécondation', 'pendant la mitose'], 'Échange de portions entre chromatides homologues.'),
      X('Une non-disjonction en méiose peut provoquer…', 'une trisomie (ex. trisomie 21)', ['une mutation par substitution', 'un crossing-over', 'aucune anomalie'], 'Un gamète reçoit deux chromosomes d’une même paire.'),
    ],
    vf: [
      V('La méiose comprend deux divisions successives.', true, 'Précédées d’une seule réplication.', 2),
      V('La fécondation rétablit la diploïdie.', true, 'n + n = 2n.'),
      V('Deux frères et sœurs (hors vrais jumeaux) ont exactement les mêmes allèles.', false, 'Les brassages rendent chaque individu unique.'),
    ],
  },
  'svt1-lithosphere': {
    notion: 'Lithosphère (expert)',
    qcm: [
      X('Pourquoi la lithosphère océanique plonge-t-elle en subduction ?', 'en vieillissant, elle se refroidit et devient plus dense que l’asthénosphère', ['elle est plus légère', 'elle est plus chaude', 'elle fond en surface'], 'Elle s’épaissit et s’alourdit.'),
      X('Où trouve-t-on les roches océaniques les plus jeunes ?', 'au niveau des dorsales', ['près des continents', 'dans les fosses', 'au centre des continents'], 'L’âge augmente en s’éloignant de la dorsale.'),
      X('Quelle roche caractérise la croûte continentale ?', 'le granite', ['le basalte', 'le gabbro', 'la péridotite'], 'Le basalte et le gabbro caractérisent la croûte océanique.'),
      X('Que révèlent les anomalies magnétiques symétriques de part et d’autre des dorsales ?', 'l’expansion océanique', ['l’existence des glaciers', 'le réchauffement climatique', 'l’arrêt du mouvement des plaques'], 'Le fond océanique enregistre les inversions du champ magnétique.'),
    ],
    vf: [
      V('La croûte continentale est moins dense que la croûte océanique.', true, 'C’est pourquoi elle ne plonge pas en subduction.', 2),
      V('Les plaques se déplacent sur l’asthénosphère, plus ductile.', true, 'La lithosphère est rigide.'),
      V('Le Pacifique est bordé par la « ceinture de feu » due aux subductions.', true, 'Volcans et séismes nombreux.'),
    ],
  },
  'svttle-climat': {
    notion: 'Climat (expert)',
    qcm: [
      X('Que mesure le rapport isotopique ¹⁸O/¹⁶O des glaces polaires ?', 'les températures du passé', ['la masse de la Terre', 'la vitesse du vent actuel', 'l’âge des volcans'], 'Il varie avec la température au moment de la chute de neige.'),
      X('Qu’est-ce qu’une boucle de rétroaction positive ?', 'un phénomène qui amplifie le changement initial', ['un phénomène qui l’annule', 'une saison', 'un cycle de 24 h'], 'Ex. : la fonte des glaces diminue l’albédo, donc plus de réchauffement.'),
      X('Quel gaz à effet de serre est le plus abondant dans l’atmosphère ?', 'la vapeur d’eau', ['le méthane', 'le CO₂', 'le protoxyde d’azote'], 'Mais le CO₂ d’origine humaine est le principal moteur du réchauffement actuel.'),
      X('Que signifie « albédo » ?', 'la fraction du rayonnement solaire réfléchie par une surface', ['la température moyenne', 'la quantité de CO₂', 'la vitesse des vents'], 'La neige a un albédo élevé.'),
    ],
    vf: [
      V('Les océans absorbent une partie du CO₂ émis par l’Homme.', true, 'Ce qui les acidifie.', 2),
      V('Le réchauffement actuel est principalement dû à des causes naturelles.', false, 'Il est principalement dû aux activités humaines (GIEC).'),
      V('Le méthane a un pouvoir réchauffant plus fort que le CO₂ par molécule.', true, 'Mais il est moins abondant.'),
    ],
  },

  // ------------------------------------------------------------------ CIVISME
  'civ-regles': {
    notion: 'Règles (expert)',
    qcm: [
      X('Quel texte fixe les droits et devoirs des élèves dans un collège ?', 'le règlement intérieur', ['le Code civil', 'la Constitution uniquement', 'le carnet de notes'], 'Il est voté par le conseil d’administration.'),
      X('Qui siège au conseil d’administration d’un collège ?', 'des représentants des personnels, des parents, des élèves et des élus', ['seulement le principal', 'seulement les professeurs', 'seulement les élèves'], 'C’est l’organe de décision de l’établissement.'),
      X('Quelle est la différence entre une punition et une sanction ?', 'la sanction, plus grave, est prononcée par le chef d’établissement ou le conseil de discipline', ['il n’y en a aucune', 'la punition est plus grave', 'la sanction est donnée par un élève'], 'Avertissement, blâme, exclusion…'),
    ],
    vf: [
      V('Une sanction doit être proportionnée à la faute.', true, 'Principe de proportionnalité.', 2),
      V('Le règlement intérieur ne s’applique pas pendant les sorties scolaires.', false, 'Il s’applique aussi pendant les sorties.'),
      V('Tout élève a le droit d’être entendu avant une sanction.', true, 'Principe du contradictoire.'),
    ],
  },
  'civ-valeurs': {
    notion: 'Valeurs (expert)',
    qcm: [
      X('Quelle loi de 1905 instaure la laïcité en France ?', 'la loi de séparation des Églises et de l’État', ['la loi Jules Ferry', 'la loi Veil', 'la loi Badinter'], 'L’État ne reconnaît ni ne salarie aucun culte.'),
      X('Quel article de la Constitution de 1958 affirme que la France est une République laïque ?', 'l’article 1er', ['l’article 49.3', 'l’article 16', 'l’article 89'], '« La France est une République indivisible, laïque, démocratique et sociale. »'),
      X('Qu’est-ce que la souveraineté nationale ?', 'le pouvoir appartient au peuple, qui l’exerce par ses représentants et le référendum', ['le pouvoir appartient au président seul', 'le pouvoir appartient à l’armée', 'le pouvoir appartient aux juges'], 'Article 3 de la Constitution.'),
    ],
    vf: [
      V('La devise « Liberté, Égalité, Fraternité » est inscrite dans la Constitution.', true, 'Article 2.', 2),
      V('La peine de mort est toujours en vigueur en France.', false, 'Elle a été abolie en 1981 (loi Badinter).'),
      V('Le 14 juillet commémore notamment la fête de la Fédération de 1790.', true, 'Et la prise de la Bastille de 1789.'),
    ],
  },
  'civ-diversite': {
    notion: 'Diversité (expert)',
    qcm: [
      X('Qu’est-ce qu’une discrimination au sens de la loi ?', 'un traitement défavorable fondé sur un critère interdit (origine, sexe, handicap…)', ['une différence d’opinion', 'une mauvaise note méritée', 'un choix de loisir'], 'Elle est punie par le Code pénal.'),
      X('Quelle institution peut être saisie en cas de discrimination ?', 'le Défenseur des droits', ['le Conseil constitutionnel', 'la mairie uniquement', 'l’Assemblée nationale'], 'Saisine gratuite.'),
      X('Qu’est-ce qu’un stéréotype ?', 'une idée toute faite appliquée à un groupe', ['une vérité scientifique', 'une loi', 'un diplôme'], 'Il peut mener aux préjugés et aux discriminations.'),
    ],
    vf: [
      V('Refuser un emploi à cause de l’origine est puni par la loi.', true, 'C’est une discrimination.', 2),
      V('Un stéréotype positif ne peut jamais blesser.', false, 'Il enferme quand même les personnes dans une case.'),
      V('L’égalité salariale entre femmes et hommes est inscrite dans la loi.', true, 'À travail égal, salaire égal.'),
    ],
  },
  'civ-harcelement': {
    notion: 'Harcèlement (expert)',
    qcm: [
      X('Depuis la loi de 2022, le harcèlement scolaire est…', 'un délit puni par la loi', ['une simple faute sans conséquence', 'autorisé entre élèves', 'puni seulement s’il a lieu en ligne'], 'Peines aggravées en cas de conséquences graves.'),
      X('Qu’est-ce qui caractérise le harcèlement ?', 'la répétition, l’intention de nuire et le déséquilibre des forces', ['une seule dispute', 'un désaccord', 'un jeu accepté par tous'], 'Il se distingue d’un conflit ponctuel.'),
      X('Quel est le numéro national contre le harcèlement ?', '3018', ['17', '15', '112'], 'Gratuit et anonyme, aussi pour le cyberharcèlement.'),
    ],
    vf: [
      V('Les témoins ont un rôle important pour faire cesser le harcèlement.', true, 'Leur silence peut encourager le harceleur.', 2),
      V('Partager une moquerie sur un réseau social n’engage pas sa responsabilité.', false, 'Relayer, c’est participer.'),
      V('Le cyberharcèlement peut continuer en dehors du collège.', true, 'Il suit la victime chez elle.'),
    ],
  },
  'civ-relations': {
    notion: 'Relations (expert)',
    qcm: [
      X('Qu’est-ce que le consentement ?', 'un accord libre, éclairé et qui peut être retiré à tout moment', ['un accord obtenu par insistance', 'un silence', 'une obligation'], 'Sans « oui » clair, il n’y a pas de consentement.'),
      X('Quelle attitude favorise la résolution d’un conflit ?', 'écouter, exprimer ses émotions sans agresser, chercher un compromis', ['crier plus fort', 'insulter', 'se venger'], 'C’est la communication non violente.'),
      X('Qu’est-ce que la médiation par les pairs ?', 'des élèves formés aident deux camarades à résoudre leur conflit', ['une punition', 'un concours', 'un examen'], 'Le médiateur ne juge pas.'),
    ],
    vf: [
      V('Une relation saine respecte la liberté de chacun.', true, 'Pas de contrôle ni de jalousie excessive.', 2),
      V('Lire les messages de quelqu’un sans son accord est une preuve d’amour.', false, 'C’est une atteinte à la vie privée.'),
      V('On peut changer d’avis après avoir dit oui.', true, 'Le consentement est réversible.'),
    ],
  },
  'civ-numerique': {
    notion: 'Numérique (expert)',
    qcm: [
      X('Que garantit le RGPD ?', 'la protection des données personnelles des Européens', ['la gratuité d’Internet', 'l’interdiction des réseaux sociaux', 'la vitesse de connexion'], 'Règlement général sur la protection des données (2018).'),
      X('Quel est l’âge de la majorité numérique en France pour s’inscrire seul sur un réseau social ?', '15 ans', ['10 ans', '13 ans', '18 ans'], 'Avant, l’accord des parents est nécessaire (loi de 2023).'),
      X('Qu’est-ce que l’hameçonnage (phishing) ?', 'un faux message qui cherche à voler des identifiants', ['un jeu de pêche', 'un antivirus', 'un réseau social'], 'Vérifie toujours l’expéditeur et l’adresse du site.'),
    ],
    vf: [
      V('Publier la photo de quelqu’un sans son accord peut être puni.', true, 'Droit à l’image.', 2),
      V('Un mot de passe sûr est un mot du dictionnaire.', false, 'Il faut un mélange long de lettres, chiffres et symboles.'),
      V('Les algorithmes des réseaux sociaux peuvent nous enfermer dans des « bulles ».', true, 'Ils proposent ce qui ressemble à ce qu’on aime déjà.'),
    ],
  },

  // ------------------------------------------------------------------ CULTURE GÉNÉRALE
  'cg-monde': {
    notion: 'Le monde (expert)',
    qcm: [
      X('Quelle est la capitale de l’Australie ?', 'Canberra', ['Sydney', 'Melbourne', 'Perth'], 'Sydney est la plus grande ville.'),
      X('Quelle est la capitale du Canada ?', 'Ottawa', ['Toronto', 'Montréal', 'Vancouver'], 'Toronto est la plus grande ville.'),
      X('Quel désert est le plus grand désert chaud du monde ?', 'le Sahara', ['le Gobi', 'le Kalahari', 'l’Atacama'], 'Environ 9 millions de km².'),
      X('Combien de pays membres compte l’Union européenne (2024) ?', '27', ['28', '25', '30'], 'Le Royaume-Uni est sorti en 2020.'),
    ],
    vf: [
      V('Le Brésil est le seul pays d’Amérique du Sud où l’on parle portugais.', true, 'Héritage de la colonisation portugaise.', 2),
      V('L’Everest est situé dans la cordillère des Andes.', false, 'Il est dans l’Himalaya.'),
      V('Le Nil traverse l’Égypte.', true, 'Il se jette dans la Méditerranée.'),
    ],
  },
  'cg-france': {
    notion: 'La France (expert)',
    qcm: [
      X('Combien de régions compte la France métropolitaine depuis 2016 ?', '13', ['22', '18', '101'], '18 en comptant l’outre-mer.'),
      X('Qui a écrit « La Déclaration des droits de la femme et de la citoyenne » (1791) ?', 'Olympe de Gouges', ['Simone Veil', 'George Sand', 'Marie Curie'], 'Elle réclame l’égalité des sexes.'),
      X('Quel président a fondé la Ve République ?', 'Charles de Gaulle', ['François Mitterrand', 'Jacques Chirac', 'Georges Pompidou'], 'En 1958.'),
      X('Quelle est la plus haute juridiction de l’ordre judiciaire ?', 'la Cour de cassation', ['le Conseil d’État', 'le tribunal de police', 'le Sénat'], 'Le Conseil d’État est la plus haute juridiction administrative.'),
    ],
    vf: [
      V('La Guyane est un territoire français d’Amérique du Sud.', true, 'C’est un département et une région d’outre-mer.', 2),
      V('Le Sénat est élu au suffrage universel direct.', false, 'Il est élu au suffrage indirect par des grands électeurs.'),
      V('Simone Veil a porté la loi autorisant l’IVG en 1975.', true, 'Loi Veil.'),
    ],
  },
  'cg-arts': {
    notion: 'Arts (expert)',
    qcm: [
      X('Quel mouvement pictural Claude Monet a-t-il inspiré ?', 'l’impressionnisme', ['le cubisme', 'le surréalisme', 'le baroque'], 'Son tableau « Impression, soleil levant » (1872) lui a donné son nom.'),
      X('Qui a peint « Guernica » ?', 'Pablo Picasso', ['Salvador Dalí', 'Henri Matisse', 'Joan Miró'], 'En 1937, contre le bombardement de la ville basque.'),
      X('Quel compositeur a écrit « Les Quatre Saisons » ?', 'Vivaldi', ['Mozart', 'Beethoven', 'Bach'], 'Concertos pour violon (1725).'),
      X('Qui a écrit « Les Misérables » ?', 'Victor Hugo', ['Émile Zola', 'Alexandre Dumas', 'Honoré de Balzac'], 'Roman publié en 1862.'),
    ],
    vf: [
      V('Beethoven est devenu sourd mais a continué à composer.', true, 'Sa 9e symphonie date de sa surdité totale.', 2),
      V('La Joconde est exposée au musée d’Orsay.', false, 'Elle est au Louvre.'),
      V('Molière est un auteur de comédies du XVIIe siècle.', true, 'L’Avare, Le Malade imaginaire…'),
    ],
  },
  'cg-sciences': {
    notion: 'Sciences (expert)',
    qcm: [
      X('Qui a énoncé la théorie de la relativité ?', 'Albert Einstein', ['Isaac Newton', 'Galilée', 'Niels Bohr'], 'Relativité restreinte (1905) puis générale (1915).'),
      X('Quel scientifique a découvert la pénicilline ?', 'Alexander Fleming', ['Louis Pasteur', 'Marie Curie', 'Robert Koch'], 'En 1928, premier antibiotique.'),
      X('Quelle est la vitesse de la lumière dans le vide ?', 'environ 300 000 km/s', ['340 m/s', '300 km/h', '3 000 km/s'], 'Exactement 299 792 458 m/s.'),
      X('Qui a reçu deux prix Nobel dans deux sciences différentes ?', 'Marie Curie (physique et chimie)', ['Albert Einstein', 'Louis Pasteur', 'Isaac Newton'], 'En 1903 et 1911.'),
    ],
    vf: [
      V('Darwin a proposé la théorie de l’évolution par sélection naturelle.', true, '« De l’origine des espèces », 1859.', 2),
      V('Le Soleil est une planète.', false, 'C’est une étoile.'),
      V('Pasteur a mis au point le vaccin contre la rage.', true, 'En 1885.'),
    ],
  },
  'cg-sport': {
    notion: 'Sport (expert)',
    qcm: [
      X('Qui a rénové les Jeux olympiques modernes ?', 'Pierre de Coubertin', ['Jules Rimet', 'Zinédine Zidane', 'Jean Bouin'], 'Premiers Jeux modernes à Athènes en 1896.'),
      X('Combien de joueurs compte une équipe de rugby à XV sur le terrain ?', '15', ['11', '13', '7'], 'D’où son nom.'),
      X('Quelle distance court-on lors d’un marathon ?', '42,195 km', ['40 km', '21,1 km', '50 km'], 'Le semi-marathon fait 21,1 km.'),
      X('En quelle année Paris a-t-elle accueilli les JO pour la troisième fois ?', '2024', ['1998', '2012', '2016'], 'Après 1900 et 1924.'),
    ],
    vf: [
      V('Les anneaux olympiques représentent les cinq continents.', true, 'Unis par l’olympisme.', 2),
      V('Le Tour de France est une course de natation.', false, 'C’est une course cycliste.'),
      V('Les Jeux paralympiques ont lieu après les Jeux olympiques.', true, 'Dans la même ville.'),
    ],
  },
  'cg-nature': {
    notion: 'Nature (expert)',
    qcm: [
      X('Quel est le plus grand animal ayant jamais vécu ?', 'la baleine bleue', ['le diplodocus', 'l’éléphant d’Afrique', 'le requin-baleine'], 'Jusqu’à 30 m et 150 tonnes.'),
      X('Quelle forêt est souvent appelée « le poumon de la planète » ?', 'l’Amazonie', ['la forêt de Brocéliande', 'la taïga sibérienne', 'la forêt noire'], 'En réalité, ce sont surtout les océans qui produisent du dioxygène.'),
      X('Quel animal est un amphibien ?', 'la salamandre', ['le lézard', 'la tortue', 'le crocodile'], 'Les amphibiens ont une peau nue et une larve aquatique.'),
      X('Combien de temps met un sac plastique pour se dégrader dans la nature ?', 'plusieurs centaines d’années', ['quelques jours', 'un mois', 'un an'], 'Il se fragmente en microplastiques.'),
    ],
    vf: [
      V('Les coraux sont des animaux.', true, 'Ils vivent en symbiose avec des algues.', 2),
      V('Le dauphin est un poisson.', false, 'C’est un mammifère marin.'),
      V('Les abeilles participent à la pollinisation de nombreuses plantes cultivées.', true, 'Environ un tiers de notre alimentation en dépend.'),
    ],
  },
};
