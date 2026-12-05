// Physique-chimie : questions supplémentaires, leçons enrichies (méthodes rédigées) et calculs en plus,
// pour les 12 chapitres de la 6e à la Terminale. Beaucoup de questions de niveau 2 et 3 (plus exigeantes).
import { calcul } from '../lycee/outils.js';

const f = (x) => String(Math.round(x * 1000) / 1000).replace('.', ',');
const one = (rng, arr) => arr[Math.floor(rng() * arr.length)];

// ---------------------------------------------------------------------------------------------
// 1. BANQUES DE QUESTIONS
// ---------------------------------------------------------------------------------------------
export const PC_BANKS = {
  'pc6-melanges': {
    notion: 'Mélanges et séparation',
    qcm: [
      { q: 'Quel mélange est homogène ?', a: 'l’eau salée', d: ['l’eau boueuse', 'l’eau et l’huile', 'le jus d’orange avec pulpe'], e: 'Une seule phase visible : le sel est dissous.' },
      { q: 'On verse 5 g de sel dans 100 g d’eau. Le sel se dissout entièrement. Quelle est la masse de la solution ?', a: '105 g', d: ['100 g', '95 g', '5 g'], e: 'La masse se conserve lors d’une dissolution : 100 + 5 = 105 g.' },
      { q: 'Quelle technique sépare l’eau et le sel dissous ?', a: 'l’évaporation (ou la distillation)', d: ['la filtration', 'la décantation', 'le tamisage'], e: 'Le sel dissous traverse le filtre ; il faut évaporer l’eau.', l: 2 },
      { q: 'Dans une ampoule à décanter contenant de l’eau et de l’huile, où se trouve l’huile ?', a: 'au-dessus, car elle est moins dense que l’eau', d: ['au fond, car elle est plus lourde', 'mélangée à l’eau', 'elle disparaît'], e: 'Le liquide le moins dense flotte sur l’autre.', l: 2 },
      { q: 'Comment appelle-t-on le liquide recueilli après une filtration ?', a: 'le filtrat', d: ['le soluté', 'le résidu', 'le solvant'], e: 'Ce qui reste dans le filtre est le résidu.' },
      { q: 'Quel test montre la présence d’eau ?', a: 'le sulfate de cuivre anhydre devient bleu', d: ['l’eau de chaux se trouble', 'une allumette s’éteint', 'le papier pH devient rouge'], e: 'Le sulfate de cuivre anhydre, blanc, bleuit au contact de l’eau.', l: 2 },
      { q: 'Une solution saturée en sel, c’est une solution…', a: 'dans laquelle on ne peut plus dissoudre de sel', d: ['qui ne contient pas de sel', 'qui est hétérogène dès le départ', 'qui bout à 50 °C'], e: 'Au-delà de la solubilité, le sel ajouté reste au fond.', l: 2 },
      { q: 'La solubilité du sel est d’environ 360 g par litre d’eau. Combien de sel peut-on dissoudre au maximum dans 0,5 L d’eau ?', a: 'environ 180 g', d: ['environ 360 g', 'environ 720 g', 'environ 36 g'], e: '0,5 L, c’est la moitié d’un litre : 360 ÷ 2 = 180 g.', l: 3 },
      { q: 'On distille du vin. Quel liquide s’évapore en premier ?', a: 'l’alcool, qui bout vers 78 °C', d: ['l’eau, qui bout à 100 °C', 'les deux en même temps', 'aucun des deux'], e: 'Le constituant qui a la plus basse température d’ébullition s’évapore d’abord.', l: 3 },
      { q: 'Une eau limpide après filtration est-elle forcément potable ?', a: 'non : elle peut contenir des microbes ou des substances dissoutes', d: ['oui, toujours', 'oui, si elle est froide', 'non, car le filtre ajoute du sel'], e: 'La filtration ne retient que les particules solides.', l: 2 },
      { q: 'Quelle masse d’eau faut-il pour avoir 250 g d’une solution contenant 20 g de sucre dissous ?', a: '230 g', d: ['270 g', '250 g', '20 g'], e: 'Masse de la solution = masse d’eau + masse de sucre : 250 − 20 = 230 g.', l: 3 },
    ],
    vf: [
      { s: 'Quand le sucre se dissout dans l’eau, il disparaît : sa masse est perdue.', v: false, e: 'Le sucre est toujours là, dispersé : la masse totale se conserve.' },
      { s: 'La filtration permet de récupérer le sel dissous dans l’eau.', v: false, e: 'Le sel dissous traverse le filtre ; il faut une évaporation.', l: 2 },
      { s: 'L’air est un mélange homogène de gaz.', v: true, e: 'Environ 78 % de diazote et 21 % de dioxygène.' },
      { s: 'Deux liquides non miscibles forment un mélange homogène.', v: false, e: 'Ils forment deux phases : le mélange est hétérogène.' },
      { s: 'La décantation est plus rapide quand les particules sont lourdes.', v: true, e: 'Les particules lourdes tombent vite au fond.', l: 2 },
    ],
    ordre: [
      { q: 'Remets dans l’ordre les étapes pour rendre potable une eau boueuse.', items: ['décantation', 'filtration', 'désinfection (chlore, UV)'], e: 'On retire d’abord les grosses particules, puis les fines, puis les microbes.', l: 2 },
    ],
    cat: [
      { label: 'les mélanges hétérogènes', members: ['eau boueuse', 'eau + huile', 'vinaigrette', 'sable mouillé'], others: ['eau sucrée', 'air', 'eau salée', 'sirop dilué'], e: 'Un mélange hétérogène montre plusieurs constituants à l’œil nu.' },
    ],
  },

  'pc5-circuits': {
    notion: 'Circuits électriques',
    qcm: [
      { q: 'Dans un circuit en série avec deux lampes, on dévisse une lampe. Que se passe-t-il ?', a: 'l’autre lampe s’éteint', d: ['l’autre brille plus', 'l’autre brille pareil', 'le générateur explose'], e: 'En série il n’y a qu’une boucle : elle est ouverte.' },
      { q: 'Dans un circuit en dérivation avec deux lampes, on dévisse une lampe. Que se passe-t-il ?', a: 'l’autre lampe continue de briller', d: ['l’autre s’éteint', 'le circuit fond', 'les deux s’éteignent'], e: 'Chaque branche forme sa propre boucle avec le générateur.' },
      { q: 'Quel est le symbole normalisé d’une lampe ?', a: 'un cercle contenant une croix', d: ['un rectangle', 'un cercle contenant un M', 'deux traits parallèles'], e: 'Le cercle avec un M est le moteur ; le rectangle, la résistance.', l: 2 },
      { q: 'Quel matériau est isolant ?', a: 'le caoutchouc', d: ['le cuivre', 'l’aluminium', 'l’eau salée'], e: 'L’eau salée conduit le courant ; les métaux aussi.' },
      { q: 'Une DEL (diode électroluminescente) ne s’allume pas. Quelle peut en être la cause ?', a: 'elle est branchée dans le mauvais sens', d: ['elle est trop neuve', 'le fil est en cuivre', 'la pile est trop chargée'], e: 'Une diode ne laisse passer le courant que dans un sens.', l: 2 },
      { q: 'Un fil relie les deux bornes d’une lampe dans un circuit en série avec une autre lampe. Que devient la lampe court-circuitée ?', a: 'elle s’éteint, et l’autre lampe brille davantage', d: ['elle brille plus fort', 'les deux s’éteignent', 'rien ne change'], e: 'Le courant passe par le fil sans résistance : la lampe court-circuitée est contournée.', l: 3 },
      { q: 'Pourquoi les appareils d’une maison sont-ils branchés en dérivation ?', a: 'pour qu’ils fonctionnent indépendamment les uns des autres', d: ['pour économiser du fil', 'pour qu’ils s’éteignent tous ensemble', 'parce que c’est obligatoire pour les lampes seulement'], e: 'Éteindre la télévision ne doit pas couper le réfrigérateur.', l: 2 },
      { q: 'Quel est le danger d’un court-circuit aux bornes d’une pile ?', a: 'le courant devient très intense et la pile chauffe', d: ['la pile se recharge', 'il n’y a aucun courant', 'la pile produit de la lumière'], e: 'Un fort courant échauffe les fils : risque d’incendie.', l: 2 },
      { q: 'Combien y a-t-il de boucles dans un circuit comportant un générateur et trois lampes en dérivation ?', a: '3 boucles', d: ['1 boucle', '2 boucles', '4 boucles'], e: 'Chaque lampe forme une boucle avec le générateur.', l: 3 },
      { q: 'Le courant électrique dans un circuit circule, par convention…', a: 'de la borne + vers la borne − à l’extérieur du générateur', d: ['de la borne − vers la borne +', 'dans les deux sens à la fois', 'uniquement dans les lampes'], e: 'C’est le sens conventionnel du courant.', l: 2 },
    ],
    vf: [
      { s: 'Le corps humain peut conduire le courant électrique.', v: true, e: 'C’est pourquoi l’électrocution est dangereuse.' },
      { s: 'Un interrupteur ouvert laisse passer le courant.', v: false, e: 'Ouvert, il coupe la boucle.' },
      { s: 'Dans un circuit en série, l’ordre des dipôles ne change pas le fonctionnement.', v: true, e: 'Le même courant traverse tous les dipôles de la boucle.', l: 2 },
      { s: 'On peut toucher une prise de courant avec les mains mouillées sans risque.', v: false, e: 'L’eau rend le contact encore plus dangereux.' },
      { s: 'Le sens de branchement d’une lampe à incandescence n’a pas d’importance.', v: true, e: 'Contrairement à la DEL, elle fonctionne dans les deux sens.', l: 2 },
    ],
    cat: [
      { label: 'les conducteurs électriques', members: ['cuivre', 'fer', 'aluminium', 'mine de crayon (graphite)', 'eau salée'], others: ['plastique', 'verre', 'bois sec', 'caoutchouc', 'air sec'], e: 'Métaux, graphite et solutions salées conduisent le courant.', l: 2 },
    ],
  },

  'pc4-reactions': {
    notion: 'Atomes et transformations chimiques',
    qcm: [
      { q: 'Combien d’atomes au total dans une molécule de méthane CH₄ ?', a: '5', d: ['4', '2', '1'], e: '1 atome de carbone + 4 atomes d’hydrogène.' },
      { q: 'Combien d’atomes d’oxygène dans 2 CO₂ ?', a: '4', d: ['2', '3', '1'], e: '2 molécules × 2 atomes d’oxygène = 4.', l: 2 },
      { q: 'Quelle équation est équilibrée ?', a: 'C + O₂ → CO₂', d: ['C + O₂ → CO', 'H₂ + O₂ → H₂O', 'CH₄ + O₂ → CO₂ + H₂O'], e: 'Il faut autant de chaque atome des deux côtés : 1 C et 2 O de chaque côté.', l: 2 },
      { q: 'Pour équilibrer 2 H₂ + O₂ → … H₂O, quel nombre faut-il placer devant H₂O ?', a: '2', d: ['1', '3', '4'], e: '4 H et 2 O à gauche : il faut 2 H₂O à droite.', l: 3 },
      { q: 'Combustion du méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O. Combien de molécules de dioxygène pour une molécule de méthane ?', a: '2', d: ['1', '4', '3'], e: 'C’est le nombre placé devant O₂.', l: 2 },
      { q: '12 g de carbone brûlent complètement avec 32 g de dioxygène. Quelle masse de CO₂ est produite ?', a: '44 g', d: ['20 g', '12 g', '32 g'], e: 'Conservation de la masse : 12 + 32 = 44 g.', l: 2 },
      { q: 'Lors d’une combustion, 10 g de réactifs ont disparu. On recueille 7 g de produits gazeux et un résidu solide. Quelle est la masse du résidu ?', a: '3 g', d: ['10 g', '17 g', '7 g'], e: 'La masse totale se conserve : 10 − 7 = 3 g.', l: 3 },
      { q: 'Quel test identifie le dioxyde de carbone ?', a: 'l’eau de chaux se trouble', d: ['le sulfate de cuivre bleuit', 'une bûchette incandescente se rallume', 'une petite détonation'], e: 'La bûchette qui se rallume, c’est le dioxygène ; la détonation, le dihydrogène.' },
      { q: 'Quel test identifie le dihydrogène ?', a: 'une petite détonation au contact d’une flamme', d: ['l’eau de chaux se trouble', 'le papier pH devient bleu', 'la bûchette s’éteint sans bruit'], e: 'Le dihydrogène brûle avec un petit « pop ».', l: 2 },
      { q: 'Pourquoi le monoxyde de carbone (CO) est-il dangereux ?', a: 'il est toxique, inodore et invisible', d: ['il a une odeur forte', 'il est coloré en rouge', 'il éteint les incendies'], e: 'Il se forme lors d’une combustion incomplète (manque de dioxygène).', l: 2 },
      { q: 'Dans la formule C₆H₁₂O₆ (glucose), combien d’atomes au total ?', a: '24', d: ['18', '12', '6'], e: '6 + 12 + 6 = 24 atomes.', l: 3 },
    ],
    vf: [
      { s: 'Au cours d’une transformation chimique, les atomes disparaissent.', v: false, e: 'Les atomes se réarrangent : ils se conservent.' },
      { s: 'La masse des réactifs consommés est égale à la masse des produits formés.', v: true, e: 'C’est la loi de conservation de la masse (Lavoisier).' },
      { s: 'La fonte de la glace est une transformation chimique.', v: false, e: 'C’est un changement d’état : les molécules restent H₂O.' },
      { s: 'Dans une équation chimique, on peut modifier les petits chiffres des formules pour l’équilibrer.', v: false, e: 'On change uniquement les nombres placés devant les formules.', l: 3 },
      { s: 'O₂ est une molécule formée de deux atomes d’oxygène.', v: true, e: 'C’est le dioxygène.' },
    ],
    cat: [
      { label: 'les transformations chimiques', members: ['combustion du bois', 'rouille du fer', 'cuisson d’un œuf', 'action du vinaigre sur le calcaire'], others: ['fonte de la glace', 'dissolution du sucre', 'évaporation de l’eau', 'broyage du poivre'], e: 'Dans une transformation chimique, de nouvelles espèces apparaissent.', l: 2 },
    ],
  },

  'pc4-lumiere-son': {
    notion: 'Lumière et son',
    qcm: [
      { q: 'On voit l’éclair puis on entend le tonnerre 3 s plus tard. À quelle distance environ est l’orage ? (son : 340 m/s)', a: 'environ 1 km', d: ['environ 340 m', 'environ 3 km', 'environ 100 m'], e: 'd = v × t = 340 × 3 = 1 020 m ≈ 1 km.', l: 2 },
      { q: 'Pourquoi n’entend-on aucun son sur la Lune ?', a: 'il n’y a pas d’air pour transmettre la vibration', d: ['il fait trop froid', 'la lumière y est trop forte', 'la gravité est trop faible'], e: 'Le son a besoin d’un milieu matériel.' },
      { q: 'Un son de fréquence 30 000 Hz est…', a: 'un ultrason, inaudible pour l’être humain', d: ['un son très grave', 'un infrason', 'un son audible et aigu'], e: 'Au-delà de 20 000 Hz : ultrasons.' },
      { q: 'Un objet qui ne produit pas de lumière mais la renvoie dans toutes les directions est…', a: 'un objet diffusant', d: ['une source primaire', 'un objet transparent', 'un objet opaque noir'], e: 'La Lune, une table, un livre diffusent la lumière qu’ils reçoivent.', l: 2 },
      { q: 'Quelle source de lumière est primaire ?', a: 'le Soleil', d: ['la Lune', 'un miroir', 'un mur blanc'], e: 'Une source primaire produit sa propre lumière.' },
      { q: 'La lumière met 8 min 20 s pour venir du Soleil. Quelle durée en secondes ?', a: '500 s', d: ['820 s', '480 s', '80 s'], e: '8 × 60 + 20 = 500 s.', l: 2 },
      { q: 'Une année-lumière, c’est…', a: 'une distance : celle parcourue par la lumière en un an', d: ['une durée d’un an', 'une vitesse', 'une énergie'], e: 'Environ 9 500 milliards de km.', l: 3 },
      { q: 'Un sonar envoie un ultrason dans l’eau (1 500 m/s). L’écho revient après 2 s. Quelle est la profondeur ?', a: '1 500 m', d: ['3 000 m', '750 m', '6 000 m'], e: 'Le son fait l’aller-retour : d = 1 500 × 2 ÷ 2 = 1 500 m.', l: 3 },
      { q: 'Plus la fréquence d’un son est grande, plus le son est…', a: 'aigu', d: ['grave', 'fort', 'lent'], e: 'La fréquence fixe la hauteur ; l’amplitude fixe le niveau sonore.' },
      { q: 'À partir de quel niveau sonore une exposition longue présente-t-elle un danger ?', a: 'environ 85 dB', d: ['environ 20 dB', 'environ 40 dB', 'environ 200 dB'], e: 'Au-delà, risque de lésions auditives irréversibles.', l: 2 },
      { q: 'Dans quel milieu le son est-il le plus rapide ?', a: 'dans l’acier', d: ['dans l’air', 'dans l’eau', 'dans le vide'], e: 'Environ 5 000 m/s dans l’acier, 1 500 m/s dans l’eau, 340 m/s dans l’air.', l: 2 },
    ],
    vf: [
      { s: 'La lumière se propage plus vite que le son.', v: true, e: '300 000 km/s contre 340 m/s dans l’air.' },
      { s: 'Le son peut se propager dans le vide.', v: false, e: 'Il lui faut un milieu matériel.' },
      { s: 'La Lune est une source primaire de lumière.', v: false, e: 'Elle diffuse la lumière du Soleil.' },
      { s: 'L’ombre d’un objet existe parce que la lumière se propage en ligne droite.', v: true, e: 'La lumière ne contourne pas l’objet opaque.', l: 2 },
      { s: 'Deux sons de même fréquence mais d’amplitudes différentes ont la même hauteur.', v: true, e: 'Seul le niveau sonore (intensité) change.', l: 3 },
    ],
    ordre: [
      { q: 'Classe ces milieux du plus lent au plus rapide pour le son.', items: ['air', 'eau', 'acier'], e: '340 m/s → 1 500 m/s → environ 5 000 m/s.', l: 2 },
    ],
  },

  'pc3-electricite': {
    notion: 'Loi d’Ohm, puissance et énergie',
    qcm: [
      { q: 'La tension aux bornes d’une résistance double. Que devient l’intensité qui la traverse ?', a: 'elle double aussi', d: ['elle est divisée par 2', 'elle ne change pas', 'elle est multipliée par 4'], e: 'U = R × I : U et I sont proportionnelles.', l: 2 },
      { q: 'Une résistance de 47 Ω est soumise à 9,4 V. Quelle est l’intensité ?', a: '0,2 A', d: ['2 A', '441,8 A', '0,02 A'], e: 'I = U / R = 9,4 / 47 = 0,2 A.', l: 2 },
      { q: 'Quelle est la résistance d’un dipôle traversé par 0,5 A sous 6 V ?', a: '12 Ω', d: ['3 Ω', '6,5 Ω', '0,08 Ω'], e: 'R = U / I = 6 / 0,5 = 12 Ω.', l: 2 },
      { q: 'Un sèche-cheveux de 2 000 W fonctionne 15 minutes. Quelle énergie consomme-t-il ?', a: '0,5 kWh', d: ['30 kWh', '2 kWh', '0,25 kWh'], e: '2 kW × 0,25 h = 0,5 kWh.', l: 3 },
      { q: 'Quelle intensité traverse une bouilloire de 2 300 W branchée sur 230 V ?', a: '10 A', d: ['0,1 A', '529 kA', '23 A'], e: 'I = P / U = 2 300 / 230 = 10 A.', l: 3 },
      { q: 'Un kWh coûte 0,25 €. Un radiateur de 1,5 kW fonctionne 4 h. Quel est le coût ?', a: '1,50 €', d: ['6 €', '0,38 €', '1 €'], e: 'E = 1,5 × 4 = 6 kWh ; 6 × 0,25 = 1,50 €.', l: 3 },
      { q: 'Combien de joules dans 1 Wh ?', a: '3 600 J', d: ['60 J', '1 000 J', '100 J'], e: '1 Wh = 1 W pendant 3 600 s.', l: 3 },
      { q: 'Pourquoi un disjoncteur coupe-t-il le courant ?', a: 'quand l’intensité devient trop grande (surcharge ou court-circuit)', d: ['quand la tension baisse', 'quand on allume une lampe', 'la nuit seulement'], e: 'Il protège l’installation contre l’échauffement des fils.', l: 2 },
      { q: 'La caractéristique U = f(I) d’une résistance est…', a: 'une droite passant par l’origine', d: ['une courbe en cloche', 'une droite horizontale', 'un cercle'], e: 'U et I sont proportionnelles : le coefficient est R.', l: 2 },
      { q: 'Dans un circuit en série, les tensions…', a: 's’additionnent : U(générateur) = U₁ + U₂', d: ['sont toutes égales', 's’annulent', 'se multiplient'], e: 'Loi d’additivité des tensions. En dérivation, les tensions sont égales.', l: 3 },
      { q: 'Dans un circuit en dérivation, l’intensité dans la branche principale…', a: 'est la somme des intensités des branches', d: ['est égale à chaque intensité de branche', 'est nulle', 'est plus petite que chaque branche'], e: 'Loi des nœuds : I = I₁ + I₂.', l: 3 },
    ],
    vf: [
      { s: 'Si la résistance augmente à tension constante, l’intensité diminue.', v: true, e: 'I = U / R.', l: 2 },
      { s: '1 kW = 100 W.', v: false, e: '1 kW = 1 000 W.' },
      { s: 'Un appareil de forte puissance consomme forcément plus d’énergie qu’un appareil faible.', v: false, e: 'L’énergie dépend aussi de la durée : E = P × t.', l: 3 },
      { s: 'En dérivation, tous les dipôles ont la même tension à leurs bornes.', v: true, e: 'Loi d’unicité des tensions en dérivation.', l: 2 },
      { s: 'L’intensité est la même en tout point d’un circuit en série.', v: true, e: 'Loi d’unicité de l’intensité en série.', l: 2 },
    ],
    ordre: [
      { q: 'Classe ces appareils de la plus petite à la plus grande puissance.', items: ['lampe DEL (8 W)', 'ordinateur portable (60 W)', 'four (2 500 W)'], e: '8 W < 60 W < 2 500 W.' },
    ],
  },

  'pc3-gravitation': {
    notion: 'Gravitation, poids et masse',
    qcm: [
      { q: 'Un objet pèse 98 N sur Terre (g = 9,8 N/kg). Quelle est sa masse ?', a: '10 kg', d: ['98 kg', '960 kg', '1 kg'], e: 'm = P / g = 98 / 9,8 = 10 kg.', l: 2 },
      { q: 'Quelle est la masse sur la Lune d’un astronaute de 80 kg sur Terre ?', a: '80 kg', d: ['13 kg', '480 kg', '0 kg'], e: 'La masse ne dépend pas du lieu.' },
      { q: 'Que se passe-t-il pour la force de gravitation si la distance entre deux objets augmente ?', a: 'elle diminue', d: ['elle augmente', 'elle ne change pas', 'elle devient négative'], e: 'Elle est inversement proportionnelle au carré de la distance.', l: 2 },
      { q: 'Si la distance entre deux astres double, la force de gravitation est…', a: 'divisée par 4', d: ['divisée par 2', 'multipliée par 2', 'inchangée'], e: 'F ∝ 1/d² : (2)² = 4.', l: 3 },
      { q: 'Qui attire l’autre : la Terre attire la Lune, ou la Lune attire la Terre ?', a: 'les deux s’attirent, avec des forces de même valeur', d: ['seule la Terre attire la Lune', 'seule la Lune attire la Terre', 'aucun des deux'], e: 'L’interaction gravitationnelle est réciproque (marées).', l: 2 },
      { q: 'Quel instrument mesure un poids ?', a: 'un dynamomètre', d: ['une balance', 'un thermomètre', 'un voltmètre'], e: 'La balance mesure la masse (kg) ; le dynamomètre une force (N).' },
      { q: 'Pourquoi la Lune ne tombe-t-elle pas sur la Terre ?', a: 'sa vitesse la fait tourner autour de la Terre : elle « tombe » sans cesse à côté', d: ['elle n’est pas attirée', 'elle est trop légère', 'le vide la repousse'], e: 'L’attraction courbe sa trajectoire en orbite.', l: 3 },
      { q: 'Une voiture parcourt 90 km en 1 h 30 min. Quelle est sa vitesse moyenne ?', a: '60 km/h', d: ['90 km/h', '135 km/h', '45 km/h'], e: 'v = 90 / 1,5 = 60 km/h.', l: 2 },
      { q: '72 km/h correspondent à…', a: '20 m/s', d: ['259,2 m/s', '72 m/s', '2 m/s'], e: '72 ÷ 3,6 = 20 m/s.', l: 2 },
      { q: 'Sur Mars, g ≈ 3,7 N/kg. Quel est le poids d’un robot de 1 000 kg ?', a: '3 700 N', d: ['1 000 N', '9 800 N', '370 N'], e: 'P = m × g = 1 000 × 3,7 = 3 700 N.', l: 3 },
      { q: 'L’énergie cinétique d’un véhicule dépend…', a: 'de sa masse et du carré de sa vitesse', d: ['seulement de sa couleur', 'de son altitude seulement', 'de sa masse seulement'], e: 'Ec = ½ m v² : à vitesse double, distance de freinage ×4.', l: 3 },
    ],
    vf: [
      { s: 'Le poids et la masse sont proportionnels.', v: true, e: 'P = m × g.', l: 2 },
      { s: 'Dans l’espace, loin de tout astre, la masse d’un objet devient nulle.', v: false, e: 'La masse ne change pas ; seul le poids peut devenir presque nul.' },
      { s: 'Le poids s’exprime en kilogrammes.', v: false, e: 'Le poids est une force : il s’exprime en newtons.' },
      { s: 'La gravitation explique le mouvement des planètes autour du Soleil.', v: true, e: 'Le Soleil attire les planètes et courbe leur trajectoire.' },
      { s: 'Doubler la vitesse d’une voiture double sa distance de freinage.', v: false, e: 'Elle est environ multipliée par 4 (Ec ∝ v²).', l: 3 },
    ],
  },

  'pc-matiere': {
    notion: 'Atome, ions et mole',
    qcm: [
      { q: 'Un atome de sodium Na a Z = 11 et A = 23. Combien de neutrons ?', a: '12', d: ['11', '23', '34'], e: 'N = A − Z = 23 − 11 = 12.' },
      { q: 'Combien d’électrons possède l’ion Mg²⁺ (Z = 12) ?', a: '10', d: ['12', '14', '2'], e: 'Il a perdu 2 électrons : 12 − 2 = 10.', l: 2 },
      { q: 'Combien d’électrons possède l’ion O²⁻ (Z = 8) ?', a: '10', d: ['8', '6', '16'], e: 'Il a gagné 2 électrons : 8 + 2 = 10.', l: 2 },
      { q: 'Quelle est la structure électronique de l’atome de chlore (Z = 17) ?', a: '1s² 2s² 2p⁶ 3s² 3p⁵', d: ['1s² 2s² 2p⁶ 3s² 3p⁶', '1s² 2s² 2p⁵', '1s² 2s² 2p⁶ 3s¹'], e: '2 + 2 + 6 + 2 + 5 = 17 électrons.', l: 3 },
      { q: 'Quelle est la masse molaire de l’eau H₂O ? (H = 1 ; O = 16 g/mol)', a: '18 g/mol', d: ['17 g/mol', '16 g/mol', '34 g/mol'], e: '2 × 1 + 16 = 18 g/mol.', l: 2 },
      { q: 'Quelle est la masse molaire du CO₂ ? (C = 12 ; O = 16 g/mol)', a: '44 g/mol', d: ['28 g/mol', '40 g/mol', '56 g/mol'], e: '12 + 2 × 16 = 44 g/mol.', l: 2 },
      { q: 'Combien de moles dans 88 g de CO₂ (M = 44 g/mol) ?', a: '2 mol', d: ['0,5 mol', '44 mol', '132 mol'], e: 'n = m / M = 88 / 44 = 2 mol.', l: 2 },
      { q: 'On dissout 10 g de sel dans 250 mL d’eau. Quelle est la concentration massique ?', a: '40 g/L', d: ['2,5 g/L', '10 g/L', '25 g/L'], e: 'Cm = m / V = 10 / 0,250 = 40 g/L.', l: 3 },
      { q: 'On dilue 10 fois une solution à 5 g/L. Quelle est la nouvelle concentration ?', a: '0,5 g/L', d: ['50 g/L', '5 g/L', '15 g/L'], e: 'Diluer 10 fois divise la concentration par 10.', l: 3 },
      { q: 'Pourquoi les gaz nobles (hélium, néon…) sont-ils très stables ?', a: 'leur couche externe est saturée (duet ou octet)', d: ['ils n’ont pas de noyau', 'ils n’ont pas d’électrons', 'ils sont radioactifs'], e: 'Les autres atomes forment des ions ou des liaisons pour leur ressembler.', l: 3 },
      { q: 'Quel est l’ordre de grandeur du rayon d’un atome ?', a: '10⁻¹⁰ m', d: ['10⁻¹⁵ m', '10⁻³ m', '10⁻²⁰ m'], e: 'Le noyau est environ 100 000 fois plus petit (10⁻¹⁵ m).', l: 3 },
    ],
    vf: [
      { s: 'La quasi-totalité de la masse d’un atome est concentrée dans son noyau.', v: true, e: 'Un électron est environ 2 000 fois plus léger qu’un nucléon.', l: 2 },
      { s: 'Deux isotopes ont le même nombre de neutrons.', v: false, e: 'Ils ont le même Z (protons) mais un nombre de neutrons différent.', l: 2 },
      { s: 'Une mole de carbone et une mole de fer contiennent le même nombre d’atomes.', v: true, e: 'Une mole contient toujours 6,02 × 10²³ entités.', l: 3 },
      { s: 'L’ion Cl⁻ a perdu un électron.', v: false, e: 'Le signe − indique qu’il en a gagné un.' },
      { s: 'L’atome est essentiellement constitué de vide.', v: true, e: 'Le noyau est minuscule par rapport à l’atome.', l: 2 },
    ],
    ordre: [
      { q: 'Range du plus petit au plus grand.', items: ['noyau', 'atome', 'molécule d’ADN', 'cellule'], e: '10⁻¹⁵ m → 10⁻¹⁰ m → quelques nm de large → 10⁻⁵ m.', l: 3 },
    ],
  },

  'pc-mouvement': {
    notion: 'Mouvement et forces',
    qcm: [
      { q: 'Un cycliste roule à vitesse constante en ligne droite. Que peut-on dire des forces qui s’exercent sur lui ?', a: 'elles se compensent', d: ['il n’y a aucune force', 'la force motrice est plus grande', 'le poids est nul'], e: 'Principe d’inertie : mouvement rectiligne uniforme ⇔ forces qui se compensent.', l: 2 },
      { q: 'Une balle est lancée vers le haut. Au sommet de sa trajectoire, quelle force s’exerce sur elle (frottements négligés) ?', a: 'uniquement son poids', d: ['aucune force', 'une force vers le haut', 'son poids et une force vers le haut'], e: 'La « force du lancer » n’existe plus une fois la balle lâchée.', l: 3 },
      { q: 'Dans un bus qui freine, les passagers sont projetés vers l’avant. Pourquoi ?', a: 'par inertie, leur corps tend à garder sa vitesse', d: ['une force les pousse vers l’avant', 'le bus recule', 'à cause du vent'], e: 'Rien ne les freine aussi vite que le bus : la ceinture le fait.', l: 2 },
      { q: 'Un coureur fait 400 m en 50 s. Quelle est sa vitesse moyenne en km/h ?', a: '28,8 km/h', d: ['8 km/h', '20 km/h', '2,2 km/h'], e: 'v = 400 / 50 = 8 m/s ; 8 × 3,6 = 28,8 km/h.', l: 3 },
      { q: 'Un mouvement est dit « uniforme » quand…', a: 'la valeur de la vitesse est constante', d: ['la trajectoire est une droite', 'l’objet est immobile', 'la vitesse augmente'], e: 'Rectiligne décrit la trajectoire ; uniforme décrit la vitesse.', l: 2 },
      { q: 'Quelle est la valeur de la force exercée par la Terre sur une pomme de 0,2 kg ? (g = 9,8 N/kg)', a: '1,96 N', d: ['0,2 N', '49 N', '9,8 N'], e: 'P = m × g = 0,2 × 9,8 = 1,96 N.', l: 2 },
      { q: 'La pomme de 0,2 kg attire-t-elle la Terre ?', a: 'oui, avec une force de même valeur (1,96 N) et de sens opposé', d: ['non, elle est trop petite', 'oui, avec une force 1 000 fois plus faible', 'non, seule la Terre attire'], e: 'Principe des actions réciproques.', l: 3 },
      { q: 'Dans quel référentiel étudie-t-on le mouvement des planètes autour du Soleil ?', a: 'le référentiel héliocentrique', d: ['le référentiel terrestre', 'le référentiel géocentrique', 'le référentiel du train'], e: 'Héliocentrique : centré sur le Soleil.', l: 3 },
      { q: 'Sur une chronophotographie, les points sont de plus en plus espacés. Le mouvement est…', a: 'accéléré', d: ['ralenti', 'uniforme', 'immobile'], e: 'Plus de distance pendant la même durée : la vitesse augmente.', l: 2 },
      { q: 'Comment représente-t-on une force ?', a: 'par un vecteur : point d’application, direction, sens et valeur', d: ['par un point', 'par un nombre seulement', 'par une courbe'], e: 'La longueur du vecteur est proportionnelle à la valeur de la force.', l: 2 },
    ],
    vf: [
      { s: 'Un objet en mouvement rectiligne uniforme peut n’être soumis à aucune force.', v: true, e: 'Ou à des forces qui se compensent : principe d’inertie.', l: 2 },
      { s: 'Si un objet ralentit, les forces qui s’exercent sur lui se compensent.', v: false, e: 'Sa vitesse change : les forces ne se compensent pas.', l: 2 },
      { s: 'Le mouvement d’un objet dépend du référentiel choisi.', v: true, e: 'Un passager est immobile dans le train, en mouvement par rapport au quai.' },
      { s: 'Pour convertir des m/s en km/h, on divise par 3,6.', v: false, e: 'On multiplie par 3,6.' },
      { s: 'Les forces d’une interaction s’exercent sur deux objets différents.', v: true, e: 'A sur B et B sur A.', l: 3 },
    ],
  },

  'pc-energie': {
    notion: 'Énergie mécanique',
    qcm: [
      { q: 'Si la vitesse d’un objet est multipliée par 3, son énergie cinétique est multipliée par…', a: '9', d: ['3', '6', '1,5'], e: 'Ec = ½ m v² : 3² = 9.', l: 2 },
      { q: 'Une voiture de 1 000 kg roule à 20 m/s. Quelle est son énergie cinétique ?', a: '200 000 J', d: ['20 000 J', '10 000 J', '400 000 J'], e: 'Ec = ½ × 1 000 × 20² = 200 000 J.', l: 2 },
      { q: 'Une pierre de 2 kg tombe de 5 m sans frottements, lâchée sans vitesse. Quelle est sa vitesse en arrivant au sol ? (g = 10 N/kg)', a: '10 m/s', d: ['5 m/s', '100 m/s', '50 m/s'], e: 'mgh = ½ mv² ⇒ v = √(2gh) = √100 = 10 m/s.', l: 3 },
      { q: 'Un skieur descend une pente avec frottements. Son énergie mécanique…', a: 'diminue', d: ['augmente', 'reste constante', 'devient négative'], e: 'Une partie est transférée sous forme thermique.', l: 2 },
      { q: 'Lors de la chute d’un objet sans frottements, que se passe-t-il ?', a: 'Epp diminue et Ec augmente d’autant', d: ['Epp et Ec diminuent', 'Ec diminue et Epp augmente', 'rien ne change'], e: 'Em = Ec + Epp reste constante.' },
      { q: 'Quel est le travail du poids d’un objet de 3 kg qui descend de 2 m ? (g = 9,8 N/kg)', a: '58,8 J (travail moteur)', d: ['−58,8 J', '6 J', '29,4 J'], e: 'W = m g h = 3 × 9,8 × 2 = 58,8 J, positif car l’objet descend.', l: 3 },
      { q: 'Une machine transfère 6 000 J en 2 minutes. Quelle est sa puissance ?', a: '50 W', d: ['3 000 W', '12 000 W', '500 W'], e: 'P = E / t = 6 000 / 120 = 50 W.', l: 3 },
      { q: 'Le rendement d’un moteur qui reçoit 1 000 J et fournit 300 J d’énergie mécanique est…', a: '30 %', d: ['70 %', '300 %', '3 %'], e: 'η = 300 / 1 000 = 0,30.', l: 3 },
      { q: 'L’énergie potentielle de pesanteur dépend…', a: 'de la masse et de l’altitude', d: ['de la vitesse', 'de la couleur', 'de la température'], e: 'Epp = m g h.' },
      { q: 'Un pendule oscille de moins en moins haut. Pourquoi ?', a: 'les frottements dissipent de l’énergie sous forme thermique', d: ['l’énergie disparaît', 'la masse diminue', 'la gravité augmente'], e: 'L’énergie se conserve globalement mais l’énergie mécanique diminue.', l: 2 },
    ],
    vf: [
      { s: 'L’énergie cinétique d’un objet immobile est nulle.', v: true, e: 'v = 0 donc Ec = 0.' },
      { s: 'L’énergie potentielle de pesanteur peut être négative selon l’origine choisie.', v: true, e: 'Si l’objet est sous l’altitude de référence, h < 0.', l: 3 },
      { s: 'Avec frottements, l’énergie mécanique se conserve.', v: false, e: 'Elle diminue.' },
      { s: 'Le joule est une unité de puissance.', v: false, e: 'Le joule mesure une énergie ; le watt une puissance.' },
      { s: 'Sans frottements, la vitesse au bas d’une chute ne dépend pas de la masse.', v: true, e: 'v = √(2gh) : la masse se simplifie.', l: 3 },
    ],
  },

  'pc1-ondes': {
    notion: 'Ondes mécaniques',
    qcm: [
      { q: 'Une onde mécanique transporte…', a: 'de l’énergie, sans transport de matière', d: ['de la matière', 'de l’eau', 'des électrons'], e: 'Un bouchon sur l’eau monte et descend sans avancer.' },
      { q: 'La houle a une période de 8 s et une longueur d’onde de 120 m. Quelle est sa célérité ?', a: '15 m/s', d: ['960 m/s', '0,067 m/s', '128 m/s'], e: 'v = λ / T = 120 / 8 = 15 m/s.', l: 2 },
      { q: 'Une onde transversale est une onde où…', a: 'la perturbation est perpendiculaire à la direction de propagation', d: ['la perturbation est parallèle à la propagation', 'il n’y a pas de perturbation', 'la matière avance avec l’onde'], e: 'Exemple : une corde secouée. Le son est longitudinal.', l: 2 },
      { q: 'Le son dans l’air est une onde…', a: 'longitudinale (compressions et dilatations)', d: ['transversale', 'électromagnétique', 'immobile'], e: 'Les couches d’air vibrent dans la direction de propagation.', l: 2 },
      { q: 'Un son a une fréquence de 440 Hz. Quelle est sa période ?', a: 'environ 2,3 ms', d: ['440 s', '0,44 s', '2,3 s'], e: 'T = 1 / f = 1 / 440 ≈ 0,0023 s.', l: 3 },
      { q: 'Le retard entre deux micros distants de 1,7 m est de 5 ms. Quelle est la célérité du son ?', a: '340 m/s', d: ['8,5 m/s', '3 400 m/s', '170 m/s'], e: 'v = d / Δt = 1,7 / 0,005 = 340 m/s.', l: 3 },
      { q: 'Si la fréquence d’une onde double dans le même milieu, sa longueur d’onde…', a: 'est divisée par 2', d: ['double', 'ne change pas', 'est multipliée par 4'], e: 'λ = v / f avec v fixée par le milieu.', l: 3 },
      { q: 'Quelle grandeur est caractéristique du milieu de propagation ?', a: 'la célérité', d: ['la fréquence', 'la période', 'l’amplitude'], e: 'La fréquence est imposée par la source.', l: 3 },
      { q: 'Quelle est la périodicité spatiale d’une onde ?', a: 'la longueur d’onde λ', d: ['la période T', 'la fréquence f', 'la célérité v'], e: 'T est la périodicité temporelle.', l: 2 },
      { q: 'Le niveau d’intensité sonore se mesure en…', a: 'décibels (dB)', d: ['hertz (Hz)', 'mètres (m)', 'watts (W)'], e: 'Il se mesure avec un sonomètre.' },
    ],
    vf: [
      { s: 'Une onde mécanique peut se propager dans le vide.', v: false, e: 'Elle a besoin d’un milieu matériel.' },
      { s: 'La fréquence d’une onde ne change pas quand elle change de milieu.', v: true, e: 'Elle est imposée par la source.', l: 3 },
      { s: 'λ = v × T.', v: true, e: 'Distance parcourue pendant une période.' },
      { s: 'Une vague déplace l’eau de l’océan jusqu’à la plage.', v: false, e: 'L’eau oscille sur place ; c’est l’énergie qui se propage.', l: 2 },
      { s: 'Plus la période est grande, plus la fréquence est grande.', v: false, e: 'f = 1 / T : elles varient en sens inverse.', l: 2 },
    ],
  },

  'pc-newton': {
    notion: 'Lois de Newton',
    qcm: [
      { q: 'Une voiture de 1 200 kg accélère à 2 m/s². Quelle est la résultante des forces ?', a: '2 400 N', d: ['600 N', '1 202 N', '24 000 N'], e: 'ΣF = m a = 1 200 × 2 = 2 400 N.', l: 2 },
      { q: 'Une balle est lancée horizontalement depuis une table. Sa trajectoire est…', a: 'une parabole', d: ['une droite horizontale', 'un cercle', 'une droite verticale'], e: 'Mouvement uniforme à l’horizontale, uniformément accéléré à la verticale.', l: 2 },
      { q: 'Lancer horizontal : la composante horizontale de la vitesse…', a: 'reste constante (frottements négligés)', d: ['augmente', 'diminue', 's’annule au sommet'], e: 'Aucune force horizontale : ax = 0.', l: 3 },
      { q: 'Un objet est lâché d’une hauteur de 20 m. Combien de temps dure la chute ? (g = 10 m/s², sans frottements)', a: '2 s', d: ['4 s', '1 s', '20 s'], e: 'h = ½ g t² ⇒ t = √(2h/g) = √4 = 2 s.', l: 3 },
      { q: 'Un ballon est lancé verticalement vers le haut à 10 m/s. Hauteur maximale ? (g = 10 m/s²)', a: '5 m', d: ['10 m', '1 m', '100 m'], e: 'v² = 2 g h ⇒ h = 100 / 20 = 5 m.', l: 3 },
      { q: 'Pour un satellite en orbite circulaire uniforme, l’accélération est dirigée…', a: 'vers le centre de la Terre', d: ['dans le sens du mouvement', 'vers l’extérieur', 'elle est nulle'], e: 'La vitesse change de direction : accélération centripète.', l: 3 },
      { q: 'Un référentiel galiléen est un référentiel dans lequel…', a: 'le principe d’inertie est vérifié', d: ['tout est immobile', 'il n’y a pas de gravité', 'la vitesse de la lumière est infinie'], e: 'Le référentiel terrestre l’est approximativement pour des expériences courtes.', l: 2 },
      { q: 'Une fusée éjecte des gaz vers le bas. Pourquoi monte-t-elle ?', a: 'les gaz exercent sur la fusée une force opposée (actions réciproques)', d: ['l’air la pousse', 'son poids s’annule', 'elle devient plus légère que l’air'], e: '3e loi de Newton : elle fonctionne même dans le vide.', l: 2 },
      { q: 'Quelle unité correspond à 1 N ?', a: '1 kg·m/s²', d: ['1 kg·m/s', '1 kg/m²', '1 J/s'], e: 'F = m a.', l: 3 },
    ],
    vf: [
      { s: 'Deux objets de masses différentes lâchés dans le vide tombent ensemble.', v: true, e: 'a = g pour tous : expérience de la plume et du marteau sur la Lune.', l: 2 },
      { s: 'Si la résultante des forces est nulle, l’objet est forcément immobile.', v: false, e: 'Il peut aussi être en mouvement rectiligne uniforme.' },
      { s: 'Le vecteur accélération a toujours le sens du vecteur vitesse.', v: false, e: 'Lors d’un freinage, il est de sens opposé.', l: 2 },
      { s: 'Dans un lancer, l’accélération est la même au sommet qu’au départ.', v: true, e: 'a = g tout au long du mouvement (frottements négligés).', l: 3 },
      { s: 'Selon la 2e loi de Newton, une force double donne une accélération double pour la même masse.', v: true, e: 'a = F / m.' },
    ],
  },

  'pctle-acides': {
    notion: 'Acides, bases et pH',
    qcm: [
      { q: 'Quel est le pH d’une solution où [H₃O⁺] = 10⁻⁵ mol/L ?', a: '5', d: ['−5', '9', '10'], e: 'pH = −log(10⁻⁵) = 5.' },
      { q: 'On dilue 10 fois une solution d’acide fort de pH 2. Quel est le nouveau pH ?', a: '3', d: ['1', '20', '0,2'], e: '[H₃O⁺] est divisée par 10 : le pH augmente de 1.', l: 2 },
      { q: 'Quelle est la base conjuguée de l’acide NH₄⁺ ?', a: 'NH₃', d: ['NH₅⁺', 'NH₂⁺', 'H₃O⁺'], e: 'L’acide cède un H⁺ : NH₄⁺ → NH₃ + H⁺.', l: 2 },
      { q: 'Quel est l’acide conjugué de l’ion hydroxyde HO⁻ ?', a: 'H₂O', d: ['H₃O⁺', 'O²⁻', 'H₂O₂'], e: 'HO⁻ + H⁺ → H₂O : l’eau est amphotère.', l: 3 },
      { q: 'Une espèce qui est l’acide d’un couple et la base d’un autre est dite…', a: 'amphotère (ampholyte)', d: ['neutre', 'saturée', 'ionique'], e: 'L’eau : acide du couple H₂O/HO⁻ et base du couple H₃O⁺/H₂O.', l: 3 },
      { q: 'Lors d’un titrage acide-base, l’équivalence correspond au moment où…', a: 'les réactifs ont été introduits dans les proportions stœchiométriques', d: ['le pH vaut toujours 7', 'la solution devient incolore', 'on a versé tout le contenu de la burette'], e: 'Le pH à l’équivalence vaut 7 seulement pour un acide fort titré par une base forte.', l: 3 },
      { q: 'À 25 °C, le pH d’une solution où [HO⁻] = 10⁻³ mol/L est…', a: '11', d: ['3', '7', '14'], e: '[H₃O⁺] = 10⁻¹⁴ / 10⁻³ = 10⁻¹¹ mol/L ⇒ pH = 11.', l: 3 },
      { q: 'Quel indicateur coloré est adapté pour repérer une équivalence vers pH 8-9 ?', a: 'la phénolphtaléine (zone de virage 8,2 – 10)', d: ['l’hélianthine (3,1 – 4,4)', 'le vert de bromocrésol (3,8 – 5,4)', 'l’eau de chaux'], e: 'La zone de virage doit contenir le pH à l’équivalence.', l: 3 },
      { q: 'Quelle précaution prendre pour diluer un acide concentré ?', a: 'verser l’acide dans l’eau, lentement, avec lunettes et gants', d: ['verser l’eau dans l’acide', 'chauffer le mélange', 'goûter pour vérifier'], e: 'La dilution est exothermique : l’inverse peut provoquer des projections.', l: 2 },
    ],
    vf: [
      { s: 'Une solution de pH 3 est 10 fois plus acide qu’une solution de pH 4.', v: true, e: 'Sa concentration en H₃O⁺ est 10 fois plus grande.', l: 2 },
      { s: 'Diluer une solution acide fait baisser son pH.', v: false, e: 'Le pH se rapproche de 7 : il augmente.', l: 2 },
      { s: 'Un acide de Brønsted capte un proton H⁺.', v: false, e: 'Il en cède un ; c’est la base qui le capte.' },
      { s: 'À 25 °C, Ke = [H₃O⁺] × [HO⁻] = 10⁻¹⁴.', v: true, e: 'C’est le produit ionique de l’eau.', l: 3 },
      { s: 'Le pH d’une solution basique est supérieur à 7 à 25 °C.', v: true, e: 'pH > 7 : basique.' },
    ],
    ordre: [
      { q: 'Classe ces solutions de la plus acide à la plus basique.', items: ['suc gastrique (pH ≈ 1,5)', 'vinaigre (pH ≈ 3)', 'eau pure (pH = 7)', 'eau savonneuse (pH ≈ 10)', 'soude (pH ≈ 13)'], e: 'Plus le pH est petit, plus la solution est acide.', l: 2 },
    ],
  },
};

// ---------------------------------------------------------------------------------------------
// 2. LEÇONS ENRICHIES : méthodes rédigées pas à pas et pièges supplémentaires
// ---------------------------------------------------------------------------------------------
export const PC_LESSONS = {
  'pc6-melanges': {
    rules: [
      { title: 'Méthode : choisir une technique de séparation', text: 'Pose-toi deux questions : **le mélange est-il homogène ou hétérogène ?** Puis : **que veut-on récupérer ?** Particules solides en suspension → **décantation** puis **filtration**. Solide dissous → **évaporation**. Deux liquides miscibles → **distillation**. Deux liquides non miscibles → **ampoule à décanter**.', examples: ['Eau + sable : décantation puis filtration ; le sable reste dans le filtre.', 'Eau + sel : on chauffe, l’eau s’évapore, le sel reste.'] },
      { title: 'Masse volumique', text: 'La **masse volumique** ρ indique la masse d’un litre (ou d’un cm³) de matière : **ρ = m / V**. Eau : **1 g/cm³ = 1 kg/L**. Un objet de masse volumique plus petite que celle de l’eau **flotte**.', examples: ['Huile : ρ ≈ 0,9 g/cm³ < 1 → elle flotte sur l’eau.', 'Un caillou de 30 g et 12 cm³ : ρ = 30 / 12 = 2,5 g/cm³ → il coule.'] },
    ],
    pitfalls: ['Un mélange limpide peut contenir des substances dissoutes : homogène ne veut pas dire pur.', 'Masse et volume ne sont pas la même chose : 1 L d’huile pèse moins de 1 kg.'],
  },
  'pc5-circuits': {
    rules: [
      { title: 'Méthode : schématiser un circuit', text: '1) Trace le **générateur** avec ses bornes + et −. 2) Remplace chaque objet par son **symbole normalisé**. 3) Relie les symboles par des **traits droits** à la règle. 4) Vérifie qu’il existe une **boucle fermée** passant par le générateur pour chaque dipôle.', examples: ['Lampe : cercle avec une croix ; moteur : cercle avec un M ; interrupteur ouvert : trait levé.'] },
      { title: 'Méthode : prévoir ce qui s’allume', text: 'Pour chaque dipôle, suis le chemin du courant depuis la borne + : s’il peut revenir à la borne − **en passant par ce dipôle**, sans interrupteur ouvert, il fonctionne. Si un **fil** offre un chemin sans dipôle, le courant le prend : c’est un **court-circuit**.', examples: ['Deux lampes en série, un interrupteur ouvert : aucune ne brille.', 'Deux lampes en dérivation, un interrupteur dans la branche 1 ouvert : seule la lampe 2 brille.'] },
    ],
    pitfalls: ['La DEL a un sens : sa patte longue (anode) côté borne +.', 'Un court-circuit du générateur est dangereux même si aucune lampe ne s’allume.'],
  },
  'pc4-reactions': {
    rules: [
      { title: 'Méthode : équilibrer une équation', text: '1) Écris les formules des réactifs et des produits. 2) Compte chaque type d’atome de chaque côté. 3) Ajuste avec des **nombres placés devant** les formules (jamais en changeant les indices). 4) Vérifie à la fin que chaque atome est en même nombre des deux côtés.', examples: ['H₂ + O₂ → H₂O : 2 O à gauche, 1 à droite → 2 H₂O ; alors 4 H à droite → 2 H₂. Résultat : 2 H₂ + O₂ → 2 H₂O.', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O : 1 C, 4 H, 4 O de chaque côté.'] },
      { title: 'Tests d’identification', text: '**Eau** : le sulfate de cuivre anhydre blanc devient **bleu**. **Dioxyde de carbone** : l’**eau de chaux se trouble**. **Dioxygène** : une bûchette incandescente se **rallume**. **Dihydrogène** : petite **détonation** à la flamme.', examples: ['Respirer dans l’eau de chaux la trouble : l’air expiré contient du CO₂.'] },
    ],
    pitfalls: ['2 H₂O, c’est 2 molécules, soit 4 atomes H et 2 atomes O.', 'Combustion incomplète (manque de dioxygène) : production de monoxyde de carbone CO, mortel.'],
  },
  'pc4-lumiere-son': {
    rules: [
      { title: 'Méthode : calculer une distance avec un écho', text: 'Pour un écho (sonar, chauve-souris), le son fait un **aller-retour** : distance parcourue = **2 × distance de l’obstacle**. Donc **d = v × t / 2**.', examples: ['Écho entendu 0,5 s après un cri face à une falaise : d = 340 × 0,5 / 2 = 85 m.'] },
      { title: 'Sources et récepteurs de lumière', text: 'Une **source primaire** produit sa lumière (Soleil, lampe, flamme). Un **objet diffusant** renvoie la lumière reçue dans toutes les directions (Lune, cahier). Le **récepteur** est l’œil (ou un capteur). Un objet est **opaque**, **translucide** ou **transparent** selon la lumière qu’il laisse passer.', examples: ['Les phases de la Lune viennent de la partie éclairée par le Soleil que nous voyons depuis la Terre.'] },
    ],
    pitfalls: ['Pour un écho, ne pas oublier de diviser par 2.', 'La fréquence (Hz) donne la hauteur ; le niveau sonore (dB) donne la force du son.'],
  },
  'pc3-electricite': {
    rules: [
      { title: 'Lois des circuits', text: '**En série** : même intensité partout ; les tensions **s’additionnent** (U = U₁ + U₂). **En dérivation** : même tension aux bornes de chaque branche ; les intensités **s’additionnent** (I = I₁ + I₂, loi des nœuds).', examples: ['Pile 9 V et deux lampes en série : si U₁ = 5 V, alors U₂ = 4 V.', 'Deux branches parcourues par 0,2 A et 0,3 A : la branche principale porte 0,5 A.'] },
      { title: 'Méthode : résoudre un problème d’électricité', text: '1) Écris les **données** avec leurs unités et convertis (mA → A, min → h ou s). 2) Choisis la **formule** (U = R × I, P = U × I, E = P × t). 3) Isole l’inconnue. 4) Calcule et écris l’**unité**. 5) Vérifie que l’ordre de grandeur est réaliste.', examples: ['Bouilloire 2 kW, 6 min : t = 0,1 h ; E = 2 × 0,1 = 0,2 kWh.', 'Lampe 60 W sous 230 V : I = 60 / 230 ≈ 0,26 A.'] },
    ],
    pitfalls: ['Minutes en heures : 15 min = 0,25 h (et pas 0,15 h).', 'Une puissance en W et une durée en h donnent des Wh, pas des kWh.'],
  },
  'pc3-gravitation': {
    rules: [
      { title: 'La gravitation universelle', text: 'Deux objets ayant une masse **s’attirent** mutuellement. Cette force est d’autant plus grande que les **masses** sont grandes et d’autant plus faible que la **distance** est grande (si la distance double, la force est divisée par 4). Elle explique les **orbites** des planètes et des satellites, et les **marées**.', examples: ['La Lune attire les océans : marées.', 'La Station spatiale tourne autour de la Terre parce qu’elle est attirée par elle.'] },
      { title: 'Méthode : poids, masse et g', text: 'Repère ce que l’on cherche : **P = m × g** ; **m = P / g** ; **g = P / m**. Vérifie les unités : **m en kg**, **P en N**, **g en N/kg**. Convertis les grammes en kilogrammes avant de calculer.', examples: ['Objet de 500 g : m = 0,5 kg ; P = 0,5 × 9,8 = 4,9 N.'] },
      { title: 'Énergie cinétique et sécurité routière', text: '**Ec = ½ m v²** (J, kg, m/s). Comme la vitesse est **au carré**, rouler 2 fois plus vite multiplie l’énergie à dissiper par **4** : la distance de freinage est environ 4 fois plus grande.', examples: ['Voiture 1 000 kg à 10 m/s : Ec = ½ × 1 000 × 100 = 50 000 J.'] },
    ],
    pitfalls: ['500 g = 0,5 kg : toujours convertir avant P = m × g.', 'La force d’attraction de la Terre sur la Lune est égale à celle de la Lune sur la Terre.'],
  },
  'pc-matiere': {
    rules: [
      { title: 'Configuration électronique', text: 'Les électrons se répartissent dans des sous-couches : **1s (2 max), 2s (2), 2p (6), 3s (2), 3p (6)**. Les électrons de la **dernière couche** (de valence) déterminent les propriétés chimiques. Un atome tend à gagner ou perdre des électrons pour obtenir la configuration du **gaz noble** le plus proche (règle du duet / de l’octet).', examples: ['Na (Z = 11) : 1s² 2s² 2p⁶ 3s¹ → perd 1 électron → Na⁺.', 'Cl (Z = 17) : 1s² 2s² 2p⁶ 3s² 3p⁵ → gagne 1 électron → Cl⁻.'] },
      { title: 'Concentration et dilution', text: 'Concentration massique : **Cm = m / V** (g/L). Concentration en quantité de matière : **C = n / V** (mol/L). Lors d’une **dilution**, la quantité de soluté se conserve : **C₁ × V₁ = C₂ × V₂**. Le **facteur de dilution** vaut F = C₁ / C₂ = V₂ / V₁.', examples: ['5 g de sucre dans 0,250 L : Cm = 20 g/L.', 'Pour diluer 10 fois avec une fiole de 100 mL, on prélève 10 mL de solution mère.'] },
    ],
    pitfalls: ['Les volumes doivent être en litres dans Cm = m / V : 250 mL = 0,250 L.', 'Diluer ne change pas la masse de soluté, seulement le volume.'],
  },
  'pc-mouvement': {
    rules: [
      { title: 'Vecteur vitesse', text: 'Le **vecteur vitesse** est tangent à la trajectoire, orienté dans le sens du mouvement, et sa longueur est proportionnelle à la vitesse. Sur une chronophotographie de durée Δt entre deux points : **v ≈ distance entre deux points / Δt**.', examples: ['Points espacés de 4 cm toutes les 0,04 s : v = 0,04 / 0,04 = 1 m/s.'] },
      { title: 'Méthode : faire le bilan des forces', text: '1) Choisis le **système** étudié. 2) Choisis le **référentiel**. 3) Liste les forces **à distance** (poids) puis **de contact** (réaction du support, tension d’un fil, frottements). 4) Représente-les par des **vecteurs** partant du centre. 5) Compare avec le mouvement grâce au **principe d’inertie**.', examples: ['Livre posé sur une table : poids (vers le bas) et réaction de la table (vers le haut) se compensent → il reste immobile.'] },
    ],
    pitfalls: ['La force n’entretient pas le mouvement : sans frottements, un objet lancé continue tout droit.', 'Rectiligne (trajectoire) et uniforme (vitesse) sont deux informations différentes.'],
  },
  'pc-energie': {
    rules: [
      { title: 'Travail d’une force', text: 'Le **travail** d’une force constante F sur un déplacement AB : **W = F × AB × cos α** (en J). Il est **moteur** (positif) si la force aide le mouvement, **résistant** (négatif) sinon. Le travail du poids ne dépend que de la **différence d’altitude** : W = m g (z_A − z_B).', examples: ['Objet de 2 kg qui descend de 3 m : W = 2 × 9,8 × 3 = 58,8 J (moteur).'] },
      { title: 'Méthode : utiliser la conservation de l’énergie', text: '1) Vérifie que les frottements sont **négligeables**. 2) Écris Em au départ = Ec + Epp. 3) Écris Em à l’arrivée. 4) Égalise : **Em(départ) = Em(arrivée)**. 5) Isole l’inconnue (souvent v ou h).', examples: ['Chute de h = 5 m, départ immobile : m g h = ½ m v² ⇒ v = √(2 × 9,8 × 5) ≈ 9,9 m/s.'] },
      { title: 'Théorème de l’énergie cinétique', text: 'La variation d’énergie cinétique est égale à la somme des travaux des forces : **ΔEc = ΣW**.', examples: ['Une voiture qui freine : le travail (négatif) des frottements fait diminuer Ec.'] },
    ],
    pitfalls: ['Dans √(2gh), la masse n’apparaît pas : tous les objets arrivent à la même vitesse sans frottements.', 'Le travail est négatif quand la force s’oppose au déplacement.'],
  },
  'pc1-ondes': {
    rules: [
      { title: 'Ondes transversales et longitudinales', text: 'Dans une onde **transversale**, la perturbation est **perpendiculaire** à la direction de propagation (corde, vague). Dans une onde **longitudinale**, elle est **parallèle** (son, ressort comprimé).', examples: ['La « ola » dans un stade est une onde transversale.'] },
      { title: 'Méthode : exploiter un enregistrement', text: 'Sur un graphique en fonction du **temps**, on mesure la **période T** (plusieurs motifs pour plus de précision). Sur un graphique en fonction de la **position**, on mesure la **longueur d’onde λ**. On relie ensuite par **v = λ / T = λ × f**.', examples: ['5 périodes durent 10 ms : T = 2 ms, f = 500 Hz. Si λ = 0,68 m, v = 0,68 × 500 = 340 m/s.'] },
    ],
    pitfalls: ['Mesurer plusieurs périodes puis diviser : plus précis qu’une seule.', 'Les ms se convertissent en s avant de calculer f = 1 / T.'],
  },
  'pc-newton': {
    rules: [
      { title: 'Méthode : appliquer la 2e loi de Newton', text: '1) Système et **référentiel galiléen**. 2) **Bilan des forces**. 3) Écris **Σ F = m a** en vecteurs. 4) **Projette** sur des axes (x horizontal, z vertical). 5) Intègre : a → v → position, en utilisant les **conditions initiales**.', examples: ['Chute libre depuis le repos : a = g ⇒ v = g t ⇒ z = ½ g t².'] },
      { title: 'Le mouvement parabolique', text: 'Pour un projectile lancé à v₀ avec un angle α (frottements négligés) : **horizontalement**, mouvement **uniforme** (x = v₀ cos α × t) ; **verticalement**, mouvement **uniformément accéléré** (z = −½ g t² + v₀ sin α × t). La trajectoire est une **parabole**.', examples: ['Un ballon lancé à l’horizontale depuis 1,25 m touche le sol après t = √(2 × 1,25 / 10) = 0,5 s.'] },
      { title: 'Mouvement circulaire uniforme', text: 'Un satellite en orbite circulaire à vitesse constante a une **accélération centripète** a = v² / r, dirigée vers le centre. C’est la force de gravitation qui la fournit.', examples: ['La Lune « tombe » en permanence vers la Terre sans jamais l’atteindre.'] },
    ],
    pitfalls: ['Un mouvement circulaire uniforme est accéléré : la direction de la vitesse change.', 'Projeter correctement : le signe dépend de l’orientation de l’axe choisi.'],
  },
  'pctle-acides': {
    rules: [
      { title: 'Produit ionique de l’eau', text: 'Dans toute solution aqueuse à 25 °C : **[H₃O⁺] × [HO⁻] = Ke = 10⁻¹⁴**. On en déduit **pH + pOH = 14**. Une solution est neutre quand [H₃O⁺] = [HO⁻] = 10⁻⁷ mol/L.', examples: ['[HO⁻] = 10⁻² mol/L ⇒ [H₃O⁺] = 10⁻¹² mol/L ⇒ pH = 12.'] },
      { title: 'Méthode : exploiter un titrage', text: '1) Écris la **réaction support** (ex. H₃O⁺ + HO⁻ → 2 H₂O). 2) Repère le **volume à l’équivalence** V_E (saut de pH ou changement de couleur). 3) À l’équivalence, **n(titré) = n(titrant versé)** (si coefficients 1 : C_A × V_A = C_B × V_E). 4) Isole la concentration cherchée.', examples: ['10 mL d’acide titrés par la soude à 0,10 mol/L, V_E = 12 mL : C_A = 0,10 × 12 / 10 = 0,12 mol/L.'] },
      { title: 'Acides forts et faibles', text: 'Un **acide fort** réagit **totalement** avec l’eau (HCl). Un **acide faible** réagit **partiellement** (acide éthanoïque, vinaigre) : la réaction mène à un **équilibre**, caractérisé par la constante d’acidité **Ka** (pKa = −log Ka). Plus le pKa est **petit**, plus l’acide est fort.', examples: ['Si pH < pKa, la forme acide prédomine ; si pH > pKa, la forme basique prédomine.'] },
    ],
    pitfalls: ['L’équivalence n’est pas forcément à pH 7.', 'Dans C_A × V_A = C_B × V_E, les volumes doivent être dans la même unité.'],
  },
};

// ---------------------------------------------------------------------------------------------
// 3. CALCULS SUPPLÉMENTAIRES (valeurs tirées au hasard, résultats exacts)
// ---------------------------------------------------------------------------------------------
export const PC_GENERATORS = {
  'pc6-melanges': [
    function genMasseSolution(rng) {
      const eau = one(rng, [100, 150, 200, 250, 500]), sel = one(rng, [5, 10, 12, 20, 25]);
      return calcul({ notion: 'Conservation de la masse', question: `On dissout ${sel} g de sel dans ${eau} g d’eau. Quelle est la masse de l’eau salée obtenue (en g) ?`, label: 'm', value: eau + sel, unit: 'g', hint: 'La masse se conserve lors d’une dissolution.', explanation: `m = ${eau} + ${sel} = ${eau + sel} g.` });
    },
    function genMasseVolumique(rng) {
      const v = one(rng, [10, 20, 25, 40, 50]), rho = one(rng, [0.8, 0.9, 1.2, 2.5, 2.7, 7.8]);
      const m = Math.round(v * rho * 100) / 100;
      return calcul({ notion: 'Masse volumique', question: `Un objet a une masse de ${f(m)} g et un volume de ${v} cm³. Calcule sa masse volumique (en g/cm³). Flotte-t-il sur l’eau ? (Réponds par la valeur.)`, label: 'ρ', value: rho, unit: 'g/cm³', hint: 'ρ = m / V ; il flotte si ρ < 1 g/cm³.', explanation: `ρ = ${f(m)} / ${v} = ${f(rho)} g/cm³ : il ${rho < 1 ? 'flotte' : 'coule'}.` });
    },
  ],
  'pc5-circuits': [
    function genConversionMa(rng) {
      const ma = one(rng, [20, 50, 150, 250, 300, 750]);
      return calcul({ notion: 'Unités', question: `Convertis ${ma} mA en ampères.`, label: 'I', value: ma / 1000, unit: 'A', hint: '1 A = 1 000 mA.', explanation: `${ma} mA = ${f(ma / 1000)} A.` });
    },
  ],
  'pc4-reactions': [
    function genLavoisier(rng) {
      const a = one(rng, [12, 24, 6, 3]), b = one(rng, [32, 16, 8, 64]);
      return calcul({ notion: 'Conservation de la masse', question: `${a} g de carbone réagissent entièrement avec ${b} g de dioxygène. Quelle masse de dioxyde de carbone se forme (en g) ?`, label: 'm', value: a + b, unit: 'g', hint: 'La masse des produits = la masse des réactifs consommés.', explanation: `m = ${a} + ${b} = ${a + b} g.` });
    },
    function genAtomes(rng) {
      const [formule, n] = one(rng, [['C₂H₆O (éthanol)', 9], ['C₃H₈ (propane)', 11], ['C₆H₁₂O₆ (glucose)', 24], ['H₂SO₄ (acide sulfurique)', 7], ['C₄H₁₀ (butane)', 14]]);
      return calcul({ notion: 'Formules chimiques', question: `Combien d’atomes au total dans une molécule de ${formule} ?`, label: 'N', value: n, hint: 'Additionne les indices (1 s’il n’y a pas d’indice).', explanation: `Total : ${n} atomes.` });
    },
  ],
  'pc4-lumiere-son': [
    function genOrage(rng) {
      const t = one(rng, [2, 3, 4, 5, 6, 9]);
      return calcul({ notion: 'Vitesse du son', question: `On entend le tonnerre ${t} s après avoir vu l’éclair. À quelle distance est l’orage (en m) ? (son : 340 m/s)`, label: 'd', value: 340 * t, unit: 'm', hint: 'd = v × t (la lumière arrive quasi instantanément).', explanation: `d = 340 × ${t} = ${340 * t} m.` });
    },
    function genEcho(rng) {
      const t = one(rng, [0.2, 0.4, 0.5, 1, 2]), milieu = one(rng, [['dans l’air', 340], ['dans l’eau', 1500]]);
      const d = milieu[1] * t / 2;
      return calcul({ notion: 'Écho', question: `Un signal sonore émis ${milieu[0]} (v = ${milieu[1]} m/s) revient en écho après ${f(t)} s. À quelle distance est l’obstacle (en m) ?`, label: 'd', value: d, unit: 'm', hint: 'Aller-retour : d = v × t / 2.', explanation: `d = ${milieu[1]} × ${f(t)} / 2 = ${f(d)} m.` });
    },
  ],
  'pc3-electricite': [
    function genOhmR(rng) {
      const r = one(rng, [10, 22, 47, 100, 150]), i = one(rng, [0.1, 0.2, 0.05]);
      const u = Math.round(r * i * 1000) / 1000;
      return calcul({ notion: 'Loi d’Ohm', question: `Un dipôle ohmique est soumis à ${f(u)} V et traversé par ${f(i * 1000)} mA. Calcule sa résistance (en Ω).`, label: 'R', value: r, unit: 'Ω', hint: 'Convertis les mA en A, puis R = U / I.', explanation: `I = ${f(i)} A ; R = ${f(u)} / ${f(i)} = ${r} Ω.` });
    },
    function genCout(rng) {
      const p = one(rng, [1, 1.5, 2, 2.5]), t = one(rng, [2, 3, 4, 6]), prix = one(rng, [0.2, 0.25]);
      return calcul({ notion: 'Énergie et facture', question: `Un appareil de ${f(p)} kW fonctionne ${t} h. Le kWh coûte ${f(prix)} €. Quel est le coût (en €) ?`, label: 'coût', value: p * t * prix, unit: '€', hint: 'E = P × t (en kWh), puis coût = E × prix du kWh.', explanation: `E = ${f(p)} × ${t} = ${f(p * t)} kWh ; coût = ${f(p * t)} × ${f(prix)} = ${f(p * t * prix)} €.` });
    },
    function genIntensiteAppareil(rng) {
      const [nom, p] = one(rng, [['une bouilloire de 2 300 W', 2300], ['un four de 3 450 W', 3450], ['un radiateur de 1 150 W', 1150], ['un fer à repasser de 1 840 W', 1840]]);
      return calcul({ notion: 'Puissance', question: `Quelle intensité traverse ${nom} branché(e) sur le secteur (230 V) ? (en A)`, label: 'I', value: p / 230, unit: 'A', hint: 'P = U × I donc I = P / U.', explanation: `I = ${p} / 230 = ${f(p / 230)} A.` });
    },
    function genAdditiviteSerie(rng) {
      const u = one(rng, [4.5, 6, 9, 12]), u1 = Math.round(u * one(rng, [0.3, 0.4, 0.6]) * 10) / 10;
      return calcul({ notion: 'Loi d’additivité des tensions', question: `Un générateur de ${f(u)} V alimente deux lampes en série. La tension aux bornes de la lampe 1 vaut ${f(u1)} V. Quelle est la tension aux bornes de la lampe 2 (en V) ?`, label: 'U₂', value: u - u1, unit: 'V', hint: 'En série, les tensions s’additionnent : U = U₁ + U₂.', explanation: `U₂ = ${f(u)} − ${f(u1)} = ${f(u - u1)} V.` });
    },
  ],
  'pc3-gravitation': [
    function genMasseDepuisPoids(rng) {
      const m = one(rng, [2, 5, 10, 20, 60, 75]);
      return calcul({ notion: 'Poids et masse', question: `Un objet a un poids de ${f(m * 9.8)} N sur Terre (g = 9,8 N/kg). Quelle est sa masse (en kg) ?`, label: 'm', value: m, unit: 'kg', hint: 'm = P / g', explanation: `m = ${f(m * 9.8)} / 9,8 = ${m} kg.` });
    },
    function genPoidsGrammes(rng) {
      const g = one(rng, [200, 250, 500, 750, 1500]);
      return calcul({ notion: 'Poids et masse', question: `Quel est le poids sur Terre d’un objet de ${g} g ? (g = 10 N/kg) (en N)`, label: 'P', value: g / 1000 * 10, unit: 'N', hint: 'Convertis d’abord les grammes en kg.', explanation: `m = ${f(g / 1000)} kg ; P = ${f(g / 1000)} × 10 = ${f(g / 100)} N.` });
    },
    function genEnergieCinetique(rng) {
      const m = one(rng, [800, 1000, 1200, 1500]), v = one(rng, [10, 15, 20, 30]);
      return calcul({ notion: 'Énergie cinétique', question: `Une voiture de ${m} kg roule à ${v} m/s. Calcule son énergie cinétique (en J).`, label: 'Ec', value: 0.5 * m * v * v, unit: 'J', hint: 'Ec = ½ × m × v²', explanation: `Ec = 0,5 × ${m} × ${v}² = ${f(0.5 * m * v * v)} J.` });
    },
  ],
  'pc-matiere': [
    function genConcentration(rng) {
      const m = one(rng, [2, 5, 10, 15, 20]), vml = one(rng, [100, 200, 250, 500]);
      return calcul({ notion: 'Concentration massique', question: `On dissout ${m} g de soluté dans de l’eau pour obtenir ${vml} mL de solution. Calcule la concentration massique (en g/L).`, label: 'Cm', value: m / (vml / 1000), unit: 'g/L', hint: 'Cm = m / V, avec V en litres.', explanation: `V = ${f(vml / 1000)} L ; Cm = ${m} / ${f(vml / 1000)} = ${f(m / (vml / 1000))} g/L.` });
    },
    function genDilution(rng) {
      const c1 = one(rng, [1, 2, 5, 10]), fct = one(rng, [2, 4, 5, 10, 20]), v2 = one(rng, [50, 100, 200, 250, 500]);
      return calcul({ notion: 'Dilution', question: `On veut préparer ${v2} mL d’une solution ${fct} fois moins concentrée qu’une solution mère à ${c1} g/L. Quel volume de solution mère prélever (en mL) ?`, label: 'V₁', value: v2 / fct, unit: 'mL', hint: 'V₁ = V₂ / F (F = facteur de dilution).', explanation: `V₁ = ${v2} / ${fct} = ${f(v2 / fct)} mL.` });
    },
    function genMolaire(rng) {
      const [nom, M] = one(rng, [['d’eau H₂O (M = 18 g/mol)', 18], ['de dioxyde de carbone CO₂ (M = 44 g/mol)', 44], ['de glucose C₆H₁₂O₆ (M = 180 g/mol)', 180], ['de chlorure de sodium NaCl (M = 58,5 g/mol)', 58.5]]);
      const n = one(rng, [0.1, 0.2, 0.5, 2, 3]);
      return calcul({ notion: 'Quantité de matière', question: `Quelle masse faut-il peser pour avoir ${f(n)} mol ${nom} ? (en g)`, label: 'm', value: n * M, unit: 'g', hint: 'm = n × M', explanation: `m = ${f(n)} × ${f(M)} = ${f(n * M)} g.` });
    },
  ],
  'pc-mouvement': [
    function genConversionVitesse(rng) {
      const kmh = one(rng, [18, 36, 54, 72, 90, 108, 130]);
      return calcul({ notion: 'Vitesse', question: `Convertis ${kmh} km/h en m/s.`, label: 'v', value: kmh / 3.6, unit: 'm/s', hint: 'On divise par 3,6.', explanation: `${kmh} / 3,6 = ${f(kmh / 3.6)} m/s.` });
    },
    function genDistanceVitesse(rng) {
      const v = one(rng, [5, 8, 12, 25]), t = one(rng, [30, 45, 60, 120]);
      return calcul({ notion: 'Vitesse', question: `Un objet se déplace à ${v} m/s pendant ${t} s en mouvement uniforme. Quelle distance parcourt-il (en m) ?`, label: 'd', value: v * t, unit: 'm', hint: 'd = v × t', explanation: `d = ${v} × ${t} = ${v * t} m.` });
    },
  ],
  'pc-energie': [
    function genVitesseChute(rng) {
      const h = one(rng, [5, 20, 45, 80, 1.25]);
      return calcul({ notion: 'Conservation de l’énergie', question: `Un objet est lâché sans vitesse d’une hauteur de ${f(h)} m. Frottements négligés, g = 10 N/kg. Quelle est sa vitesse en arrivant au sol (en m/s) ?`, label: 'v', value: Math.sqrt(2 * 10 * h), unit: 'm/s', hint: 'm g h = ½ m v² donc v = √(2 g h).', explanation: `v = √(2 × 10 × ${f(h)}) = ${f(Math.sqrt(20 * h))} m/s.` });
    },
    function genTravailPoids(rng) {
      const m = one(rng, [2, 5, 10]), h = one(rng, [3, 4, 10]);
      return calcul({ notion: 'Travail d’une force', question: `Un objet de ${m} kg descend de ${h} m. Calcule le travail de son poids (en J, g = 9,8 N/kg).`, label: 'W', value: m * 9.8 * h, unit: 'J', hint: 'W = m × g × h (positif quand l’objet descend).', explanation: `W = ${m} × 9,8 × ${h} = ${f(m * 9.8 * h)} J.` });
    },
    function genRendement(rng) {
      const recu = one(rng, [500, 1000, 2000, 4000]), pct = one(rng, [25, 30, 40, 80, 90]);
      return calcul({ notion: 'Rendement', question: `Un moteur reçoit ${recu} J et fournit ${recu * pct / 100} J d’énergie utile. Quel est son rendement (en %) ?`, label: 'η', value: pct, unit: '%', hint: 'η = énergie utile / énergie reçue × 100.', explanation: `η = ${recu * pct / 100} / ${recu} × 100 = ${pct} %.` });
    },
  ],
  'pc1-ondes': [
    function genPeriodeMesuree(rng) {
      const n = one(rng, [4, 5, 10]), T = one(rng, [2, 2.5, 4, 5]);
      return calcul({ notion: 'Période et fréquence', question: `Sur un oscillogramme, ${n} périodes durent ${f(n * T)} ms. Quelle est la fréquence du signal (en Hz) ?`, label: 'f', value: 1000 / T, unit: 'Hz', hint: 'T = durée / nombre de périodes, en secondes ; puis f = 1 / T.', explanation: `T = ${f(n * T)} / ${n} = ${f(T)} ms = ${f(T / 1000)} s ; f = 1 / ${f(T / 1000)} = ${f(1000 / T)} Hz.` });
    },
    function genRetard(rng) {
      const d = one(rng, [0.68, 1.02, 1.7, 3.4]), v = 340;
      return calcul({ notion: 'Célérité', question: `Deux micros sont séparés de ${f(d)} m dans l’air (v = 340 m/s). Quel est le retard du son entre les deux (en ms) ?`, label: 'Δt', value: d / v * 1000, unit: 'ms', hint: 'Δt = d / v, puis convertis en ms.', explanation: `Δt = ${f(d)} / 340 = ${f(d / v)} s = ${f(d / v * 1000)} ms.` });
    },
  ],
  'pc-newton': [
    function genDureeChute(rng) {
      const t = one(rng, [1, 2, 3, 0.5]), h = 0.5 * 10 * t * t;
      return calcul({ notion: 'Chute libre', question: `Un objet est lâché sans vitesse d’une hauteur de ${f(h)} m (g = 10 m/s², frottements négligés). Combien de temps dure la chute (en s) ?`, label: 't', value: t, unit: 's', hint: 'h = ½ g t² donc t = √(2h / g).', explanation: `t = √(2 × ${f(h)} / 10) = ${f(t)} s.` });
    },
    function genHauteurMax(rng) {
      const v0 = one(rng, [5, 10, 15, 20]);
      return calcul({ notion: 'Lancer vertical', question: `Un objet est lancé verticalement vers le haut à ${v0} m/s (g = 10 m/s², sans frottements). Quelle hauteur maximale atteint-il au-dessus du point de lancer (en m) ?`, label: 'h', value: v0 * v0 / 20, unit: 'm', hint: 'Au sommet v = 0 : v₀² = 2 g h.', explanation: `h = ${v0}² / (2 × 10) = ${f(v0 * v0 / 20)} m.` });
    },
    function genForce(rng) {
      const m = one(rng, [0.5, 2, 70, 1200]), a = one(rng, [0.5, 2, 3, 4]);
      return calcul({ notion: '2e loi de Newton', question: `Quelle force résultante faut-il pour donner une accélération de ${f(a)} m/s² à un objet de ${f(m)} kg (en N) ?`, label: 'F', value: m * a, unit: 'N', hint: 'ΣF = m × a', explanation: `F = ${f(m)} × ${f(a)} = ${f(m * a)} N.` });
    },
  ],
  'pctle-acides': [
    function genPhDilution(rng) {
      const ph = one(rng, [1, 2, 3]), fct = one(rng, [10, 100, 1000]);
      return calcul({ notion: 'pH et dilution', question: `On dilue ${fct} fois une solution d’acide fort de pH ${ph}. Quel est le nouveau pH ?`, label: 'pH', value: ph + Math.round(Math.log10(fct)), hint: 'Diluer 10 fois augmente le pH de 1.', explanation: `[H₃O⁺] est divisée par ${fct} : pH = ${ph} + ${Math.round(Math.log10(fct))} = ${ph + Math.round(Math.log10(fct))}.` });
    },
    function genPhBase(rng) {
      const k = one(rng, [1, 2, 3, 4]);
      return calcul({ notion: 'Produit ionique de l’eau', question: `À 25 °C, une solution a [HO⁻] = 10⁻${k} mol/L. Quel est son pH ?`, label: 'pH', value: 14 - k, hint: '[H₃O⁺] × [HO⁻] = 10⁻¹⁴.', explanation: `[H₃O⁺] = 10⁻${14 - k} mol/L ⇒ pH = ${14 - k}.` });
    },
    function genTitrage(rng) {
      const cb = one(rng, [0.1, 0.05, 0.2]), va = one(rng, [10, 20]), ve = one(rng, [8, 10, 12, 15]);
      return calcul({ notion: 'Titrage', question: `On titre ${va} mL d’acide chlorhydrique par de la soude à ${f(cb)} mol/L. L’équivalence est obtenue pour ${ve} mL versés. Quelle est la concentration de l’acide (en mol/L) ?`, label: 'C_A', value: cb * ve / va, unit: 'mol/L', hint: 'À l’équivalence : C_A × V_A = C_B × V_E.', explanation: `C_A = ${f(cb)} × ${ve} / ${va} = ${f(cb * ve / va)} mol/L.` });
    },
  ],
};
