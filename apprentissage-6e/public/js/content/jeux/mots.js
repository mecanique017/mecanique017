// Banque de mots + définitions pour les jeux (pendu, mots croisés, memory).
// m = mot (un seul mot, sans espace), d = définition courte, s = matière.
export const MOTS = [
  // Français
  { m: 'verbe', d: 'Mot qui exprime une action ou un état et qui se conjugue', s: 'francais' },
  { m: 'adjectif', d: 'Mot qui qualifie un nom et s’accorde avec lui', s: 'francais' },
  { m: 'pronom', d: 'Mot qui remplace un nom (il, elle, nous…)', s: 'francais' },
  { m: 'sujet', d: 'Il fait l’action ; le verbe s’accorde avec lui', s: 'francais' },
  { m: 'adverbe', d: 'Mot invariable qui précise un verbe (vite, souvent…)', s: 'francais' },
  { m: 'synonyme', d: 'Mot de sens très proche d’un autre', s: 'francais' },
  { m: 'antonyme', d: 'Mot de sens contraire', s: 'francais' },
  { m: 'préfixe', d: 'Élément placé avant le radical (re-, in-, dé-…)', s: 'francais' },
  { m: 'suffixe', d: 'Élément placé après le radical (-eur, -ment…)', s: 'francais' },
  { m: 'métaphore', d: 'Comparaison sans outil de comparaison', s: 'francais' },
  { m: 'conte', d: 'Récit merveilleux qui commence souvent par « Il était une fois »', s: 'francais' },
  { m: 'fable', d: 'Court récit qui se termine par une morale', s: 'francais' },
  { m: 'imparfait', d: 'Temps du passé pour le décor et les habitudes', s: 'francais' },
  { m: 'homophone', d: 'Mot qui se prononce comme un autre mais s’écrit différemment', s: 'francais' },
  // Maths
  { m: 'fraction', d: 'Nombre qui représente des parts égales d’un tout (3/4)', s: 'maths' },
  { m: 'périmètre', d: 'Longueur du tour d’une figure', s: 'maths' },
  { m: 'aire', d: 'Mesure de la surface d’une figure', s: 'maths' },
  { m: 'rayon', d: 'Segment qui relie le centre d’un cercle à un point du cercle', s: 'maths' },
  { m: 'diamètre', d: 'Segment qui traverse le cercle en passant par son centre', s: 'maths' },
  { m: 'angle', d: 'Figure formée par deux demi-droites de même origine', s: 'maths' },
  { m: 'losange', d: 'Quadrilatère qui a quatre côtés de même longueur', s: 'maths' },
  { m: 'rectangle', d: 'Quadrilatère qui a quatre angles droits', s: 'maths' },
  { m: 'quotient', d: 'Résultat d’une division', s: 'maths' },
  { m: 'produit', d: 'Résultat d’une multiplication', s: 'maths' },
  { m: 'somme', d: 'Résultat d’une addition', s: 'maths' },
  { m: 'compas', d: 'Instrument pour tracer des cercles', s: 'maths' },
  { m: 'équerre', d: 'Instrument pour tracer des angles droits', s: 'maths' },
  { m: 'symétrie', d: 'Transformation qui agit comme un pliage', s: 'maths' },
  // Sciences
  { m: 'fusion', d: 'Passage de l’état solide à l’état liquide', s: 'sciences' },
  { m: 'vapeur', d: 'L’eau à l’état gazeux', s: 'sciences' },
  { m: 'cellule', d: 'Unité de base de tous les êtres vivants', s: 'sciences' },
  { m: 'mammifère', d: 'Animal qui a des poils et des mamelles', s: 'sciences' },
  { m: 'insecte', d: 'Animal à six pattes', s: 'sciences' },
  { m: 'herbivore', d: 'Animal qui ne mange que des végétaux', s: 'sciences' },
  { m: 'métamorphose', d: 'Transformation complète d’un animal au cours de sa vie', s: 'sciences' },
  { m: 'planète', d: 'Astre qui tourne autour d’une étoile', s: 'sciences' },
  { m: 'étoile', d: 'Astre qui produit sa propre lumière, comme le Soleil', s: 'sciences' },
  { m: 'satellite', d: 'Astre qui tourne autour d’une planète, comme la Lune', s: 'sciences' },
  { m: 'éolienne', d: 'Machine qui produit de l’électricité grâce au vent', s: 'sciences' },
  { m: 'isolant', d: 'Matériau qui ne laisse pas passer le courant', s: 'sciences' },
  { m: 'pile', d: 'Générateur qui fournit l’énergie dans un petit circuit', s: 'sciences' },
  // Histoire-géo
  { m: 'préhistoire', d: 'Période avant l’invention de l’écriture', s: 'histoire-geo' },
  { m: 'néolithique', d: 'Période où les humains deviennent agriculteurs', s: 'histoire-geo' },
  { m: 'nomade', d: 'Qui se déplace sans cesse, sans habitat fixe', s: 'histoire-geo' },
  { m: 'cité', d: 'Ville grecque indépendante avec son territoire', s: 'histoire-geo' },
  { m: 'démocratie', d: 'Régime où les citoyens décident ensemble', s: 'histoire-geo' },
  { m: 'Olympie', d: 'Lieu des jeux en l’honneur de Zeus', s: 'histoire-geo' },
  { m: 'empereur', d: 'Chef d’un empire, comme Auguste', s: 'histoire-geo' },
  { m: 'forum', d: 'Place publique au centre d’une ville romaine', s: 'histoire-geo' },
  { m: 'aqueduc', d: 'Construction qui amène l’eau jusqu’à la ville', s: 'histoire-geo' },
  { m: 'métropole', d: 'Très grande ville qui concentre population et pouvoirs', s: 'histoire-geo' },
  { m: 'littoral', d: 'Zone de contact entre la terre et la mer', s: 'histoire-geo' },
  { m: 'continent', d: 'Grande étendue de terre (l’Afrique, l’Asie…)', s: 'histoire-geo' },
  { m: 'équateur', d: 'Ligne imaginaire entre l’hémisphère Nord et l’hémisphère Sud', s: 'histoire-geo' },
  // Anglais
  { m: 'dog', d: 'Chien, en anglais', s: 'anglais' },
  { m: 'school', d: 'École, en anglais', s: 'anglais' },
  { m: 'yellow', d: 'Jaune, en anglais', s: 'anglais' },
  { m: 'brother', d: 'Frère, en anglais', s: 'anglais' },
  { m: 'teacher', d: 'Professeur, en anglais', s: 'anglais' },
  { m: 'Monday', d: 'Lundi, en anglais', s: 'anglais' },
  { m: 'apple', d: 'Pomme, en anglais', s: 'anglais' },
  { m: 'thirteen', d: 'Le nombre 13, en anglais', s: 'anglais' },
];

export const MATIERES_JEUX = [
  { id: 'tout', name: 'Toutes les matières', emoji: '🌈' },
  { id: 'francais', name: 'Français', emoji: '🇫🇷' },
  { id: 'maths', name: 'Maths', emoji: '📐' },
  { id: 'sciences', name: 'Sciences', emoji: '🔬' },
  { id: 'histoire-geo', name: 'Histoire-Géo', emoji: '🏛️' },
  { id: 'anglais', name: 'Anglais', emoji: '🇬🇧' },
];

/** Mot en majuscules sans accents (pour les grilles et le pendu). */
export const toGrid = (m) => m.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z]/g, '');
export const motsDe = (subject) => (subject && subject !== 'tout' ? MOTS.filter((x) => x.s === subject) : MOTS);
