// Questions supplémentaires (collège) pour varier les séries des chapitres aux banques les plus courtes.
// Format identique à content/bank.js (qcm : q, a, d, e, l? ; vf : s, v, e, l?).
export default {
  'sci-matiere': {
    notion: 'États et transformations de la matière',
    qcm: [
      { q: 'Comment appelle-t-on le passage direct de l’état solide à l’état gazeux ?', a: 'la sublimation', d: ['la fusion', 'la condensation', 'la solidification'], e: 'La neige carbonique (CO₂ solide) se sublime à température ambiante.', l: 2 },
      { q: 'Quelle est l’unité de masse dans le système international ?', a: 'le kilogramme (kg)', d: ['le litre (L)', 'le mètre (m)', 'le degré (°C)'], e: 'Le litre mesure un volume, pas une masse.' },
      { q: 'Combien de millilitres dans 1 litre ?', a: '1 000 mL', d: ['100 mL', '10 mL', '10 000 mL'], e: '1 L = 1 000 mL = 1 dm³.' },
      { q: 'Quelle technique permet de séparer les constituants d’une encre ?', a: 'la chromatographie', d: ['la décantation', 'la filtration', 'l’aimantation'], e: 'Les colorants migrent plus ou moins vite sur le papier.', l: 2 },
      { q: 'Dans un mélange eau + huile, l’huile…', a: 'flotte au-dessus de l’eau', d: ['se dissout dans l’eau', 'coule au fond', 'disparaît'], e: 'L’huile est moins dense que l’eau et ne s’y mélange pas.' },
      { q: 'Laisser reposer de l’eau boueuse pour que la terre tombe au fond s’appelle…', a: 'la décantation', d: ['l’évaporation', 'la fusion', 'la sublimation'], e: 'Les particules lourdes se déposent au fond.' },
      { q: 'Une eau minérale est…', a: 'un mélange (eau + sels minéraux dissous)', d: ['un corps pur', 'un solide', 'un gaz'], e: 'L’étiquette indique les minéraux dissous.' },
    ],
    vf: [
      { s: 'Un litre d’eau a une masse d’environ 1 kilogramme.', v: true, e: '1 L d’eau ≈ 1 kg.' },
      { s: 'Pendant qu’un glaçon pur fond, sa température reste à 0 °C.', v: true, e: 'Pendant un changement d’état d’un corps pur, la température reste constante.', l: 2 },
      { s: 'La filtration permet de récupérer le sel dissous dans l’eau.', v: false, e: 'Le sel dissous traverse le filtre : il faut évaporer l’eau.' },
    ],
  },
  'sci-energie': {
    notion: 'Énergie',
    qcm: [
      { q: 'Quelle source d’énergie utilise la chaleur de l’intérieur de la Terre ?', a: 'la géothermie', d: ['l’éolien', 'le nucléaire', 'le charbon'], e: 'Géo = Terre, thermie = chaleur.' },
      { q: 'Quelle est l’unité de l’énergie ?', a: 'le joule (J)', d: ['le volt (V)', 'le mètre (m)', 'le gramme (g)'], e: 'On utilise aussi le kilowattheure (kWh) pour l’électricité.', l: 2 },
      { q: 'Dans une centrale nucléaire, quelle est la source d’énergie ?', a: 'l’uranium', d: ['le vent', 'le soleil', 'l’eau des rivières'], e: 'L’uranium est une ressource non renouvelable.' },
      { q: 'Quelle énergie possède un objet en mouvement ?', a: 'l’énergie de mouvement (cinétique)', d: ['l’énergie chimique', 'l’énergie lumineuse', 'aucune énergie'], e: 'Plus il va vite, plus il a d’énergie.' },
      { q: 'Lequel de ces gestes permet d’économiser l’énergie ?', a: 'éteindre la lumière en quittant une pièce', d: ['laisser la télévision en veille', 'ouvrir la fenêtre avec le chauffage allumé', 'laisser le chargeur branché'], e: 'Les petits gestes réduisent la consommation.' },
      { q: 'Un vélo à dynamo convertit l’énergie de mouvement en…', a: 'énergie électrique', d: ['énergie chimique', 'énergie nucléaire', 'énergie du vent'], e: 'La dynamo alimente la lampe du vélo.' },
      { q: 'La biomasse (bois, déchets végétaux) est une énergie…', a: 'renouvelable si elle est bien gérée', d: ['fossile', 'nucléaire', 'impossible à utiliser'], e: 'Les plantes repoussent en quelques années.', l: 2 },
    ],
    vf: [
      { s: 'Le charbon, le pétrole et le gaz sont des énergies fossiles.', v: true, e: 'Ils se sont formés en des millions d’années.' },
      { s: 'Une énergie renouvelable ne s’épuise pas à l’échelle humaine.', v: true, e: 'Soleil, vent, eau se renouvellent en permanence.' },
      { s: 'Une lampe transforme toute l’énergie électrique en lumière.', v: false, e: 'Une partie est perdue sous forme de chaleur.', l: 2 },
    ],
  },
  'sci-vivant': {
    notion: 'Le vivant',
    qcm: [
      { q: 'Comment respirent les poissons ?', a: 'avec des branchies', d: ['avec des poumons', 'par la peau uniquement', 'ils ne respirent pas'], e: 'Les branchies prélèvent le dioxygène dissous dans l’eau.' },
      { q: 'Comment appelle-t-on un animal qui mange d’autres animaux ?', a: 'un carnivore', d: ['un herbivore', 'un décomposeur', 'un producteur'], e: 'Exemple : le loup.' },
      { q: 'Quel groupe a des plumes ?', a: 'les oiseaux', d: ['les mammifères', 'les reptiles', 'les poissons'], e: 'Les plumes sont un attribut propre aux oiseaux actuels.' },
      { q: 'Comment appelle-t-on le transport du pollen d’une fleur à une autre ?', a: 'la pollinisation', d: ['la germination', 'la respiration', 'la digestion'], e: 'Les insectes comme les abeilles y participent beaucoup.' },
      { q: 'Quel gaz les animaux rejettent-ils en respirant ?', a: 'le dioxyde de carbone', d: ['le dioxygène', 'l’azote', 'l’hélium'], e: 'Ils absorbent du dioxygène et rejettent du dioxyde de carbone.' },
      { q: 'Combien de pattes a un insecte ?', a: '6', d: ['8', '4', '10'], e: 'Les araignées (8 pattes) ne sont pas des insectes.' },
      { q: 'La graine qui se développe en une nouvelle plante :', a: 'germe', d: ['fond', 'se dissout', 's’évapore'], e: 'C’est la germination.' },
    ],
    vf: [
      { s: 'Le lombric (ver de terre) est un décomposeur.', v: true, e: 'Il recycle la matière organique du sol.' },
      { s: 'Les champignons sont des végétaux qui font de la photosynthèse.', v: false, e: 'Les champignons n’ont pas de chlorophylle.', l: 2 },
      { s: 'La grenouille est un amphibien.', v: true, e: 'Son têtard vit dans l’eau, l’adulte aussi sur terre.' },
    ],
  },
  'sci-terre': {
    notion: 'La planète Terre',
    qcm: [
      { q: 'Quelle planète surnomme-t-on « la planète rouge » ?', a: 'Mars', d: ['Vénus', 'Jupiter', 'Saturne'], e: 'Sa surface contient des oxydes de fer.' },
      { q: 'Quelle planète est célèbre pour ses anneaux bien visibles ?', a: 'Saturne', d: ['Mars', 'Mercure', 'la Terre'], e: 'Ils sont faits de glace et de roches.' },
      { q: 'Qu’est-ce qu’une étoile ?', a: 'un astre qui produit sa propre lumière', d: ['une planète froide', 'un satellite', 'un nuage'], e: 'Le Soleil est une étoile.' },
      { q: 'Quelle couche de gaz entoure la Terre ?', a: 'l’atmosphère', d: ['la croûte', 'le noyau', 'l’océan'], e: 'Elle nous protège et contient l’air que nous respirons.' },
      { q: 'Comment appelle-t-on une forte secousse du sol ?', a: 'un séisme', d: ['une éruption', 'une marée', 'une éclipse'], e: 'On dit aussi tremblement de terre.' },
      { q: 'Quelle part de la surface de la Terre est recouverte d’eau ?', a: 'environ 70 %', d: ['environ 10 %', 'environ 30 %', 'la totalité'], e: 'C’est pourquoi on l’appelle la planète bleue.' },
      { q: 'Où se trouve le point cardinal opposé au nord ?', a: 'au sud', d: ['à l’est', 'à l’ouest', 'au centre'], e: 'Nord ↔ sud, est ↔ ouest.' },
    ],
    vf: [
      { s: 'La Lune produit sa propre lumière.', v: false, e: 'Elle renvoie la lumière du Soleil.' },
      { s: 'La Terre est la troisième planète à partir du Soleil.', v: true, e: 'Mercure, Vénus, puis la Terre.' },
      { s: 'Un séisme peut provoquer un tsunami.', v: true, e: 'Un séisme sous la mer peut soulever une vague géante.', l: 2 },
    ],
  },
  'sci-techno': {
    notion: 'Objets techniques',
    qcm: [
      { q: 'Quel symbole représente une lampe dans un schéma électrique ?', a: 'un cercle avec une croix', d: ['un rectangle vide', 'un triangle', 'une flèche seule'], e: 'C’est le symbole normalisé de la lampe.', l: 2 },
      { q: 'Quel objet transforme l’énergie électrique en mouvement ?', a: 'un moteur électrique', d: ['une pile', 'une lampe', 'un interrupteur'], e: 'Le moteur fait tourner l’axe.' },
      { q: 'Quel matériau est recyclable à l’infini sans perdre ses qualités ?', a: 'le verre', d: ['le papier', 'le bois', 'le tissu'], e: 'Le verre se refond et se remoule.' },
      { q: 'Pourquoi les câbles électriques sont-ils entourés de plastique ?', a: 'le plastique est un isolant qui protège', d: ['pour qu’ils soient plus lourds', 'pour conduire mieux', 'pour la couleur seulement'], e: 'L’isolant évite les électrocutions et les courts-circuits.' },
      { q: 'Comment appelle-t-on un circuit où les composants sont branchés les uns à la suite des autres ?', a: 'un circuit en série', d: ['un circuit en dérivation', 'un circuit ouvert', 'un court-circuit'], e: 'Une seule boucle relie tous les composants.' },
      { q: 'Dans quelle poubelle jette-t-on en général une bouteille en plastique vide ?', a: 'le bac de tri (emballages)', d: ['les ordures ménagères', 'le compost', 'la nature'], e: 'Les emballages sont recyclés.' },
    ],
    vf: [
      { s: 'Une pile usagée se jette dans un point de collecte spécial.', v: true, e: 'Elle contient des substances polluantes.' },
      { s: 'L’eau pure du robinet n’est jamais dangereuse avec l’électricité.', v: false, e: 'L’eau courante conduit l’électricité : danger !' },
      { s: 'Dans un circuit en dérivation, si une lampe grille, l’autre peut rester allumée.', v: true, e: 'Chaque lampe a sa propre boucle.', l: 2 },
    ],
  },
  'math-geometrie': {
    notion: 'Vocabulaire de géométrie',
    qcm: [
      { q: 'Comment appelle-t-on un angle qui mesure exactement 90° ?', a: 'un angle droit', d: ['un angle aigu', 'un angle obtus', 'un angle plat'], e: 'L’équerre permet de le vérifier.' },
      { q: 'Un angle de 180° est un angle…', a: 'plat', d: ['droit', 'aigu', 'nul'], e: 'Ses deux côtés forment une droite.' },
      { q: 'Combien un hexagone a-t-il de côtés ?', a: '6', d: ['5', '8', '7'], e: 'Penta = 5, hexa = 6, octo = 8.' },
      { q: 'Comment appelle-t-on la ligne qui fait le tour d’un cercle ?', a: 'la circonférence', d: ['le rayon', 'le diamètre', 'le centre'], e: 'Sa longueur est le périmètre du cercle.' },
      { q: 'Quel quadrilatère a ses côtés opposés parallèles deux à deux ?', a: 'le parallélogramme', d: ['le trapèze quelconque', 'le cerf-volant', 'le triangle'], e: 'Rectangle, losange et carré sont des parallélogrammes particuliers.', l: 2 },
      { q: 'Le périmètre d’un carré de 5 cm de côté est…', a: '20 cm', d: ['25 cm', '10 cm', '15 cm'], e: '4 × 5 = 20 cm.' },
      { q: 'Quel instrument permet de mesurer un angle ?', a: 'le rapporteur', d: ['le compas', 'la règle seule', 'l’équerre'], e: 'Le rapporteur est gradué en degrés.' },
      { q: 'La médiatrice d’un segment est la droite qui…', a: 'le coupe en son milieu perpendiculairement', d: ['le prolonge', 'lui est parallèle', 'passe par une extrémité'], e: 'Tout point de la médiatrice est à égale distance des extrémités.', l: 3 },
    ],
    vf: [
      { s: 'Un angle aigu mesure moins de 90°.', v: true, e: 'Aigu : entre 0° et 90°.' },
      { s: 'Un triangle peut avoir deux angles droits.', v: false, e: 'La somme des angles vaut 180° : deux angles droits feraient déjà 180°.', l: 2 },
      { s: 'Un losange a ses quatre côtés de même longueur.', v: true, e: 'C’est sa définition.' },
    ],
  },
  'hg-prehistoire': {
    notion: 'Préhistoire',
    qcm: [
      { q: 'Comment appelle-t-on les objets fabriqués en pierre taillée ?', a: 'des outils (bifaces, grattoirs…)', d: ['des pièces de monnaie', 'des tablettes d’écriture', 'des armes en fer'], e: 'Le biface est un outil emblématique du Paléolithique.' },
      { q: 'Quel animal les humains domestiquent-ils dès le Néolithique ?', a: 'le mouton (et la chèvre, le bœuf…)', d: ['le dinosaure', 'le mammouth', 'le lion'], e: 'L’élevage apparaît avec l’agriculture.' },
      { q: 'Les nomades sont des humains qui…', a: 'se déplacent pour trouver leur nourriture', d: ['vivent toujours au même endroit', 'cultivent des champs', 'écrivent des livres'], e: 'Au Paléolithique, les humains suivent les troupeaux.' },
      { q: 'Quel savoir-faire permet au Néolithique de fabriquer des récipients ?', a: 'la poterie (céramique)', d: ['la métallurgie du fer', 'l’imprimerie', 'le verre soufflé'], e: 'Les poteries servent à conserver les récoltes.' },
      { q: 'Comment appelle-t-on les spécialistes qui étudient les traces du passé dans le sol ?', a: 'les archéologues', d: ['les astronomes', 'les géologues', 'les historiens de l’art uniquement'], e: 'Ils fouillent et datent les vestiges.' },
      { q: 'Qu’est-ce qu’un menhir ?', a: 'une grande pierre dressée', d: ['une grotte ornée', 'un outil en os', 'un village'], e: 'Exemple : les alignements de Carnac en Bretagne.', l: 2 },
    ],
    vf: [
      { s: 'Le Néolithique commence avant le Paléolithique.', v: false, e: 'Le Paléolithique (« pierre ancienne ») vient d’abord.' },
      { s: 'Les premiers agriculteurs construisent des villages.', v: true, e: 'Ils se sédentarisent près de leurs champs.' },
      { s: 'Lucy est une célèbre australopithèque découverte en Éthiopie.', v: true, e: 'Elle a vécu il y a environ 3,2 millions d’années.', l: 2 },
    ],
  },
  'hg-antiquite': {
    notion: 'Méditerranée antique',
    qcm: [
      { q: 'Quelle déesse protège la cité d’Athènes ?', a: 'Athéna', d: ['Héra', 'Aphrodite', 'Artémis'], e: 'Le Parthénon lui est dédié.' },
      { q: 'Comment s’appelle le grand temple d’Athéna sur l’Acropole ?', a: 'le Parthénon', d: ['le Colisée', 'le Panthéon de Rome', 'la pyramide de Khéops'], e: 'Il est construit au Ve siècle av. J.-C.' },
      { q: 'Où les citoyens athéniens votent-ils les lois ?', a: 'à l’Ecclésia (l’assemblée)', d: ['au Sénat romain', 'au palais du roi', 'au temple'], e: 'Ils se réunissent sur la colline de la Pnyx.', l: 2 },
      { q: 'Quel poète a écrit (selon la tradition) l’Énéide, sur les origines de Rome ?', a: 'Virgile', d: ['Homère', 'Platon', 'Ulysse'], e: 'Virgile écrit sous l’empereur Auguste.', l: 3 },
      { q: 'Quel livre raconte l’histoire et les croyances des Hébreux ?', a: 'la Bible hébraïque', d: ['l’Iliade', 'le Coran', 'l’Odyssée'], e: 'Elle est rédigée sur plusieurs siècles.' },
      { q: 'À Sparte, l’éducation des garçons est surtout…', a: 'militaire', d: ['artistique', 'religieuse uniquement', 'inexistante'], e: 'Sparte forme des soldats.', l: 2 },
    ],
    vf: [
      { s: 'Les Grecs croyaient en un seul dieu.', v: false, e: 'Ils étaient polythéistes.' },
      { s: 'Les jeux Olympiques antiques avaient lieu en l’honneur de Zeus.', v: true, e: 'À Olympie, tous les quatre ans.' },
      { s: 'À Athènes, les esclaves pouvaient voter.', v: false, e: 'Seuls les citoyens (hommes libres nés de parents athéniens) votaient.' },
    ],
  },
  'hg-empire-romain': {
    notion: 'Empire romain',
    qcm: [
      { q: 'Quelle était la capitale de l’Empire romain ?', a: 'Rome', d: ['Athènes', 'Lutèce', 'Carthage'], e: 'Rome est située sur le Tibre, en Italie.' },
      { q: 'Comment s’appelait Paris à l’époque romaine ?', a: 'Lutèce', d: ['Lugdunum', 'Massalia', 'Burdigala'], e: 'Lugdunum est Lyon, Massalia Marseille, Burdigala Bordeaux.', l: 2 },
      { q: 'Quel monument romain servait aux courses de chars ?', a: 'le cirque', d: ['l’amphithéâtre', 'le forum', 'les thermes'], e: 'À Rome, le Circus Maximus.' },
      { q: 'À quoi servaient les thermes ?', a: 'aux bains publics et à la détente', d: ['aux combats', 'à prier', 'à voter'], e: 'Ils comptaient bains chauds, tièdes et froids.' },
      { q: 'Comment appelle-t-on la diffusion du mode de vie romain dans les provinces ?', a: 'la romanisation', d: ['la colonisation grecque', 'la Renaissance', 'la Réforme'], e: 'Langue latine, villes, routes, citoyenneté…' },
      { q: 'Quel monument de Nîmes est un célèbre amphithéâtre romain ?', a: 'les arènes', d: ['la tour Eiffel', 'le Mont-Saint-Michel', 'le château de Versailles'], e: 'Les arènes de Nîmes datent du Ier siècle.', l: 2 },
    ],
    vf: [
      { s: 'Le pont du Gard fait partie d’un aqueduc romain.', v: true, e: 'Il amenait l’eau jusqu’à Nîmes.' },
      { s: 'Les Romains parlaient grec dans tout l’Empire.', v: false, e: 'Le latin domine à l’ouest, le grec à l’est.' },
      { s: 'Auguste devient le premier empereur en 27 av. J.-C.', v: true, e: 'Il met fin à la République.', l: 2 },
    ],
  },
  'hg-reperes': {
    notion: 'Repères géographiques',
    qcm: [
      { q: 'Quel est le plus haut sommet du monde ?', a: 'l’Everest', d: ['le mont Blanc', 'le Kilimandjaro', 'l’Aconcagua'], e: 'Il culmine à environ 8 849 m, dans l’Himalaya.' },
      { q: 'Quelle est la capitale de l’Espagne ?', a: 'Madrid', d: ['Barcelone', 'Lisbonne', 'Rome'], e: 'Lisbonne est la capitale du Portugal.' },
      { q: 'Quel désert est le plus grand désert chaud du monde ?', a: 'le Sahara', d: ['le désert de Gobi', 'l’Atacama', 'le Kalahari'], e: 'Il couvre une grande partie du nord de l’Afrique.' },
      { q: 'Quel fleuve traverse Paris ?', a: 'la Seine', d: ['la Loire', 'le Rhône', 'la Garonne'], e: 'La Seine se jette dans la Manche.' },
      { q: 'Combien y a-t-il de continents (en comptant l’Antarctique) ?', a: '6', d: ['4', '5', '8'], e: 'Afrique, Amérique, Antarctique, Asie, Europe, Océanie.' },
      { q: 'Quelle ligne imaginaire passe par Greenwich, près de Londres ?', a: 'le méridien d’origine', d: ['l’équateur', 'le tropique du Cancer', 'le cercle polaire'], e: 'Il sert de référence pour les longitudes.', l: 2 },
    ],
    vf: [
      { s: 'La Loire est le plus long fleuve de France.', v: true, e: 'Environ 1 000 km.' },
      { s: 'Le Massif central se trouve au centre-sud de la France.', v: true, e: 'C’est un ancien massif volcanique.' },
      { s: 'L’Amazonie se trouve en Afrique.', v: false, e: 'Elle se trouve en Amérique du Sud.' },
    ],
  },
  'hg-habiter': {
    notion: 'Habiter',
    qcm: [
      { q: 'Quelle est la ville la plus peuplée de France (avec son agglomération) ?', a: 'Paris', d: ['Lyon', 'Marseille', 'Lille'], e: 'L’agglomération parisienne compte plus de 10 millions d’habitants.' },
      { q: 'Comment appelle-t-on l’espace situé autour d’une grande ville, où les maisons se mêlent aux champs ?', a: 'l’espace périurbain', d: ['le centre historique', 'le désert', 'le littoral'], e: 'Beaucoup d’habitants y vivent et travaillent en ville.' },
      { q: 'Qu’est-ce qu’une métropole ?', a: 'une grande ville qui exerce des fonctions de commandement', d: ['un petit village', 'une île déserte', 'une montagne'], e: 'Elle concentre entreprises, universités, transports…' },
      { q: 'Comment appelle-t-on les déplacements quotidiens entre le domicile et le travail ?', a: 'les migrations pendulaires', d: ['les migrations internationales', 'le tourisme', 'l’exode rural'], e: 'Comme un pendule : aller le matin, retour le soir.', l: 2 },
      { q: 'Comment appelle-t-on le départ massif des habitants des campagnes vers les villes ?', a: 'l’exode rural', d: ['la périurbanisation', 'le tourisme', 'la littoralisation'], e: 'Il a été très fort en France au XXe siècle.', l: 2 },
      { q: 'Quelle mégapole est la plus peuplée du monde ?', a: 'Tokyo (agglomération)', d: ['Paris', 'Rome', 'Madrid'], e: 'Son agglomération compte environ 37 millions d’habitants.', l: 3 },
    ],
    vf: [
      { s: 'Les bidonvilles sont des quartiers d’habitat précaire.', v: true, e: 'Ils manquent souvent d’eau courante et d’électricité.' },
      { s: 'Les très hautes montagnes sont des espaces très densément peuplés.', v: false, e: 'Le relief et le froid rendent la vie difficile : peu d’habitants.' },
      { s: 'Habiter, c’est aussi se déplacer, travailler et se divertir dans un lieu.', v: true, e: 'C’est le sens géographique du mot.' },
    ],
  },
  '5e-moyen-age': {
    notion: 'Moyen Âge',
    qcm: [
      { q: 'Comment appelle-t-on le paysan qui n’est pas libre et dépend du seigneur ?', a: 'le serf', d: ['le vassal', 'le chevalier', 'le moine'], e: 'Le serf ne peut pas quitter la seigneurie.' },
      { q: 'Où vivent les moines ?', a: 'dans un monastère (une abbaye)', d: ['dans un château fort', 'dans un palais impérial', 'dans un bidonville'], e: 'Ils prient et travaillent selon une règle.' },
      { q: 'Quel style d’église apparaît au XIIe siècle avec de grandes verrières ?', a: 'le style gothique', d: ['le style roman', 'le style baroque', 'le style moderne'], e: 'Exemple : Notre-Dame de Paris.', l: 2 },
      { q: 'Quel roi capétien accède au trône en 987 ?', a: 'Hugues Capet', d: ['Charlemagne', 'Louis XIV', 'Clovis'], e: 'Il fonde la dynastie des Capétiens.', l: 2 },
      { q: 'Quels sont les trois ordres de la société médiévale ?', a: 'ceux qui prient, ceux qui combattent, ceux qui travaillent', d: ['les rois, les reines, les princes', 'les riches, les pauvres, les marchands', 'les Grecs, les Romains, les Gaulois'], e: 'Clergé, noblesse et paysans.' },
      { q: 'Quelle ville sainte les croisés veulent-ils prendre ?', a: 'Jérusalem', d: ['Rome', 'Paris', 'Athènes'], e: 'Elle est prise en 1099 lors de la première croisade.' },
    ],
    vf: [
      { s: 'Les chevaliers appartiennent à la noblesse.', v: true, e: 'Ils combattent à cheval pour leur seigneur.' },
      { s: 'Au Moyen Âge, l’Église est peu présente dans la vie des gens.', v: false, e: 'Elle encadre toute la vie, du baptême à la mort.' },
      { s: 'L’Empire byzantin est l’héritier de l’Empire romain d’Orient.', v: true, e: 'Il dure jusqu’en 1453.', l: 2 },
    ],
  },
};
