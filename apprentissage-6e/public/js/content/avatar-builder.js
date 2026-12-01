// @ts-check
// Créateur d'avatar de CAP Études : catalogue des traits physiques (gratuits) et des équipements
// (payants en pièces, gagnées avec les bons résultats). Module PUR (aucun DOM), testé dans Node.
//
// Un avatar personnalisé est enregistré sous la forme d'un code compact « c:xxxxxxxxxxxxxxxxxx »
// (un caractère base 36 par réglage, dans l'ordre de FIELDS). Ce code suffit à redessiner l'avatar
// partout : en-tête, ligues, appli Parents (le résumé envoyé aux parents le contient déjà).

/** @typedef {{ id: string, label: string, price?: number, level?: number, color?: string, [k: string]: unknown }} Option */
/** @typedef {{ id: string, label: string, group: string, options: Option[], color?: boolean }} Field */

// ─── Traits physiques (toujours gratuits : chaque élève doit pouvoir se représenter) ───────────
const SKIN = [
  ['porcelaine', 'Porcelaine', '#f7dccb'], ['clair-rose', 'Clair rosé', '#f1c7ae'], ['clair-dore', 'Clair doré', '#efc89f'],
  ['beige', 'Beige', '#e3b48c'], ['olive-clair', 'Olive clair', '#d6a77a'], ['olive', 'Olive', '#c49163'],
  ['caramel', 'Caramel', '#b47a4b'], ['ambre', 'Ambre', '#a06a3f'], ['cuivre', 'Brun cuivré', '#8a5532'],
  ['brun', 'Brun', '#734327'], ['brun-profond', 'Brun profond', '#5a321c'], ['ebene', 'Ébène', '#3f2314'],
];
const HAIR_COLORS = [
  ['noir', 'Noir', '#1c1612', 0], ['brun-fonce', 'Brun foncé', '#3b2618', 0], ['chatain', 'Châtain', '#6a4128', 0],
  ['auburn', 'Auburn', '#7f3a1f', 0], ['roux', 'Roux', '#b5532a', 0], ['blond-fonce', 'Blond foncé', '#a87b45', 0],
  ['blond', 'Blond', '#d9b36c', 0], ['platine', 'Platine', '#e8dcc0', 0], ['gris', 'Gris', '#9a9a9a', 0], ['blanc', 'Blanc', '#ececec', 0],
  ['bleu', 'Bleu électrique', '#2f6bff', 60], ['rose', 'Rose bonbon', '#ff5fa8', 60], ['violet', 'Violet', '#8b4dff', 60], ['vert', 'Vert menthe', '#28c99a', 80],
];
const EYE_COLORS = [
  ['brun-fonce', 'Brun foncé', '#3a2418'], ['brun', 'Brun', '#5b3a22'], ['noisette', 'Noisette', '#7b5a2c'], ['ambre', 'Ambre', '#a8742a'],
  ['vert', 'Vert', '#4d7a3c'], ['bleu', 'Bleu', '#3f74b5'], ['gris', 'Gris', '#7c8792'],
];
const PALETTE = [
  ['bleu', 'Bleu', '#2c5fd6'], ['rouge', 'Rouge', '#d63a3a'], ['vert', 'Vert', '#2f9e62'], ['jaune', 'Jaune', '#f2b705'],
  ['violet', 'Violet', '#7a4fd6'], ['rose', 'Rose', '#e4559a'], ['orange', 'Orange', '#f07a24'], ['noir', 'Noir', '#25262b'],
  ['blanc', 'Blanc', '#eef0f4'], ['gris', 'Gris', '#8a8f9a'], ['marine', 'Marine', '#1c2c55'], ['turquoise', 'Turquoise', '#1aa6b7'],
];
const named = (/** @type {any[][]} */ list) => list.map(([id, label, color, price]) => ({ id, label, color, price: price || 0 }));
const opts = (/** @type {any[][]} */ list) => list.map(([id, label, price, level]) => ({ id, label, price: price || 0, level: level || 1 }));

/** Ordre des réglages = ordre des caractères du code « c:… ». NE PAS réordonner (codes déjà enregistrés). */
/** @type {Field[]} */
export const FIELDS = [
  { id: 'skin', label: 'Teint', group: 'visage', color: true, options: named(SKIN) },
  { id: 'face', label: 'Forme du visage', group: 'visage', options: opts([['ovale', 'Ovale'], ['rond', 'Rond'], ['carre', 'Carré'], ['coeur', 'Cœur'], ['long', 'Allongé']]) },
  { id: 'eyes', label: 'Forme des yeux', group: 'visage', options: opts([['amande', 'En amande'], ['ronds', 'Ronds'], ['etires', 'Étirés'], ['tombants', 'Tombants'], ['releves', 'Relevés']]) },
  { id: 'eyeColor', label: 'Couleur des yeux', group: 'visage', color: true, options: named(EYE_COLORS) },
  { id: 'brows', label: 'Sourcils', group: 'visage', options: opts([['naturels', 'Naturels'], ['fins', 'Fins'], ['epais', 'Épais'], ['arques', 'Arqués'], ['droits', 'Droits']]) },
  { id: 'nose', label: 'Nez', group: 'visage', options: opts([['moyen', 'Moyen'], ['etroit', 'Étroit'], ['large', 'Large'], ['arrondi', 'Arrondi'], ['aquilin', 'Aquilin']]) },
  { id: 'mouth', label: 'Bouche', group: 'visage', options: opts([['sourire', 'Sourire'], ['fine', 'Fine'], ['moyenne', 'Moyenne'], ['pulpeuse', 'Pulpeuse'], ['grand-sourire', 'Grand sourire']]) },
  { id: 'hair', label: 'Coiffure', group: 'cheveux', options: opts([
    ['court', 'Court'], ['rase', 'Rasé'], ['degrade', 'Dégradé'], ['boucles-courtes', 'Boucles courtes'], ['crepus-courts', 'Crépus courts'],
    ['afro', 'Afro'], ['macarons', 'Macarons (puffs)'], ['tresses', 'Tresses'], ['locs', 'Locs'], ['nattes-collees', 'Nattes collées'],
    ['carre', 'Carré'], ['long-lisse', 'Long lisse'], ['long-ondule', 'Long ondulé'], ['queue', 'Queue de cheval'], ['chignon', 'Chignon'],
    ['banane', 'Banane'], ['chauve', 'Crâne rasé'],
  ]) },
  { id: 'hairColor', label: 'Couleur des cheveux', group: 'cheveux', color: true, options: named(HAIR_COLORS) },
  { id: 'facial', label: 'Barbe et moustache', group: 'cheveux', options: opts([['aucune', 'Aucune'], ['moustache', 'Moustache'], ['bouc', 'Bouc'], ['barbe-courte', 'Barbe courte'], ['barbe', 'Barbe']]) },
  { id: 'marks', label: 'Signes particuliers', group: 'visage', options: opts([['aucun', 'Aucun'], ['rousseur', 'Taches de rousseur'], ['grain', 'Grain de beauté'], ['vitiligo', 'Vitiligo'], ['fossettes', 'Fossettes']]) },
  // ─── Équipements (payants : pièces gagnées avec les bons résultats ; parfois un niveau minimal) ─
  { id: 'outfit', label: 'Tenue', group: 'tenue', options: opts([
    ['tshirt', 'T-shirt'], ['sweat', 'Sweat à capuche'], ['polo', 'Polo'], ['jean', 'Veste en jean', 80], ['maillot', 'Maillot de sport', 80],
    ['cuir', 'Blouson cuir', 150, 2], ['labo', 'Blouse de scientifique', 150, 2], ['costume', 'Costume', 200, 3], ['kimono', 'Kimono', 200, 3],
    ['spatiale', 'Combinaison spatiale', 300, 4], ['armure', 'Armure néon', 400, 5], ['cape', 'Cape de héros', 350, 5],
  ]) },
  { id: 'outfitColor', label: 'Couleur de la tenue', group: 'tenue', color: true, options: named(PALETTE) },
  { id: 'glasses', label: 'Lunettes', group: 'accessoires', options: opts([
    ['aucunes', 'Aucunes'], ['rondes', 'Rondes'], ['rectangles', 'Rectangulaires'], ['soleil', 'Lunettes de soleil', 60], ['etoiles', 'Lunettes étoiles', 120, 2], ['visiere', 'Visière néon', 250, 4],
  ]) },
  { id: 'headwear', label: 'Couvre-chef', group: 'accessoires', options: opts([
    ['aucun', 'Aucun'], ['foulard', 'Foulard (hijab)'], ['turban', 'Turban'], ['bandeau', 'Bandeau', 40], ['casquette', 'Casquette', 80],
    ['casquette-envers', 'Casquette à l’envers', 80], ['bonnet', 'Bonnet', 70], ['casque-audio', 'Casque audio', 150, 2], ['couronne', 'Couronne', 400, 5],
  ]) },
  { id: 'earrings', label: 'Boucles d’oreilles', group: 'accessoires', options: opts([['aucunes', 'Aucunes'], ['perles', 'Perles', 40], ['creoles', 'Créoles dorées', 90], ['diamants', 'Clous diamant', 200, 3]]) },
  { id: 'neck', label: 'Cou', group: 'accessoires', options: opts([['aucun', 'Rien'], ['chaine', 'Chaîne dorée', 120, 2], ['echarpe', 'Écharpe', 70], ['medaille', 'Médaille d’or', 250, 4], ['ruban', 'Ruban du respect']]) },
  { id: 'background', label: 'Décor', group: 'decor', options: opts([
    ['ciel', 'Ciel'], ['menthe', 'Menthe'], ['lavande', 'Lavande'], ['coucher', 'Coucher de soleil', 60], ['neon', 'Néon', 120, 2],
    ['espace', 'Espace', 200, 3], ['or', 'Or', 400, 5], ['fresque', 'Fresque du vivre-ensemble'],
  ]) },
];
// Le foulard et le turban sont gratuits : ce sont des choix personnels, pas des récompenses.

/** Objets de DISTINCTION : impossibles à acheter, débloqués par un badge (matière Civisme). */
export const BADGE_ITEMS = { 'neck:ruban': 'civisme-mediateur', 'background:fresque': 'civisme-ambassadeur' };
for (const [k, badge] of Object.entries(BADGE_ITEMS)) {
  const [field, option] = k.split(':');
  const o = FIELDS.find((f) => f.id === field)?.options.find((x) => x.id === option);
  if (o) o.badge = badge;
}

export const GROUPS = [
  { id: 'visage', label: 'Visage', emoji: '🙂' }, { id: 'cheveux', label: 'Cheveux', emoji: '💇' },
  { id: 'tenue', label: 'Tenue', emoji: '👕' }, { id: 'accessoires', label: 'Accessoires', emoji: '🕶️' }, { id: 'decor', label: 'Décor', emoji: '🖼️' },
];

/** @typedef {Record<string, string>} AvatarConfig  réglage → id d'option */

/**
 * Modèles « portraits » : point de départ du créateur, inspiré de chaque portrait de la catégorie Portraits
 * (content/avatars.js). Seuls les réglages cités changent ; le reste garde la valeur par défaut.
 * @type {Record<string, AvatarConfig>}
 */
export const PORTRAIT_PRESETS = {
  'lyceen-lunettes': { skin: 'clair-rose', hair: 'boucles-courtes', hairColor: 'blond-fonce', eyeColor: 'brun', glasses: 'rondes', marks: 'rousseur', outfit: 'sweat', outfitColor: 'marine', mouth: 'sourire' },
  'frange-lilas': { skin: 'porcelaine', hair: 'long-lisse', hairColor: 'noir', eyeColor: 'brun-fonce', eyes: 'amande', outfit: 'sweat', outfitColor: 'violet', mouth: 'sourire', background: 'lavande' },
  'boucles-rousses': { skin: 'clair-rose', hair: 'long-ondule', hairColor: 'roux', eyeColor: 'vert', marks: 'rousseur', outfit: 'jean', outfitColor: 'bleu', mouth: 'grand-sourire' },
  'sweat-prune': { skin: 'clair-dore', hair: 'carre', hairColor: 'brun-fonce', eyeColor: 'ambre', eyes: 'ronds', marks: 'rousseur', outfit: 'sweat', outfitColor: 'violet', mouth: 'sourire' },
  'blouson-cuir': { skin: 'clair-dore', hair: 'court', hairColor: 'brun-fonce', eyeColor: 'ambre', marks: 'rousseur', earrings: 'creoles', outfit: 'cuir', outfitColor: 'noir', mouth: 'sourire' },
  'veste-jean': { skin: 'brun', hair: 'crepus-courts', hairColor: 'noir', eyeColor: 'brun-fonce', facial: 'barbe', outfit: 'jean', outfitColor: 'bleu', mouth: 'sourire' },
  'sweat-noir': { skin: 'brun', hair: 'degrade', hairColor: 'noir', eyeColor: 'brun-fonce', facial: 'barbe', neck: 'chaine', outfit: 'sweat', outfitColor: 'noir', mouth: 'sourire' },
  'col-roule': { skin: 'olive', hair: 'court', hairColor: 'noir', eyeColor: 'brun-fonce', brows: 'epais', facial: 'barbe-courte', outfit: 'polo', outfitColor: 'noir', mouth: 'fine' },
};


const B36 = '0123456789abcdefghijklmnopqrstuvwxyz';
export const CODE_RE = new RegExp(`^c:[0-9a-z]{${FIELDS.length}}$`);
/** @param {string} id */
export const fieldById = (id) => FIELDS.find((f) => f.id === id);

/** Avatar de départ (tout gratuit). @type {AvatarConfig} */
export const DEFAULT_CONFIG = Object.fromEntries(FIELDS.map((f) => [f.id, f.options[0].id]));
Object.assign(DEFAULT_CONFIG, { skin: 'caramel', hair: 'boucles-courtes', hairColor: 'brun-fonce', eyeColor: 'brun', outfitColor: 'bleu' });

/** Identifiant d'inventaire d'un équipement payant. @param {string} field @param {string} option */
export const itemId = (field, option) => `ab-${field}-${option}`;
/** @param {unknown} id */
export const isBuilderItem = (id) => typeof id === 'string' && /^ab-[a-zA-Z]+-[a-z0-9-]+$/.test(id) && !!priced(id);
/** Option payante désignée par un id d'inventaire. @param {string} id */
function priced(id) {
  const m = /^ab-([a-zA-Z]+)-(.+)$/.exec(id);
  const o = m && fieldById(m[1])?.options.find((x) => x.id === m[2]);
  return o && (o.price || 0) > 0 ? o : null;
}
/** Prix, niveau et distinction requise d'une option. @param {string} field @param {string} option */
export function optionCost(field, option) {
  const o = fieldById(field)?.options.find((x) => x.id === option);
  return { price: o?.price || 0, level: o?.level || 1, badge: /** @type {string|undefined} */ (o?.badge) };
}
/** L'option est-elle utilisable (gratuite, achetée, ou débloquée par sa distinction) ? */
export function isOwned(field, option, inventory = /** @type {string[]} */ ([]), badges = /** @type {string[]} */ ([])) {
  const c = optionCost(field, option);
  if (c.badge) return badges.includes(c.badge);
  return c.price === 0 || inventory.includes(itemId(field, option));
}
/** Éléments d'une configuration pas encore utilisables (à acheter, ou à débloquer par une distinction). */
export function missingItems(config, inventory = /** @type {string[]} */ ([]), badges = /** @type {string[]} */ ([])) {
  return FIELDS.filter((f) => !isOwned(f.id, config[f.id], inventory, badges)).map((f) => ({ field: f.id, option: config[f.id], ...optionCost(f.id, config[f.id]), label: f.options.find((o) => o.id === config[f.id])?.label || '' }));
}

/** Configuration valide : options inconnues → valeur par défaut. @param {unknown} raw @returns {AvatarConfig} */
export function normalizeConfig(raw) {
  const r = raw && typeof raw === 'object' ? /** @type {Record<string, unknown>} */ (raw) : {};
  return Object.fromEntries(FIELDS.map((f) => [f.id, f.options.some((o) => o.id === r[f.id]) ? /** @type {string} */ (r[f.id]) : DEFAULT_CONFIG[f.id]]));
}
/** Code compact « c:… » d'une configuration. @param {AvatarConfig} config */
export function encodeConfig(config) {
  const c = normalizeConfig(config);
  return 'c:' + FIELDS.map((f) => B36[Math.max(0, f.options.findIndex((o) => o.id === c[f.id]))]).join('');
}
/** Configuration d'un code « c:… » (null si le code est invalide). @param {unknown} code @returns {AvatarConfig | null} */
export function decodeConfig(code) {
  if (typeof code !== 'string' || !CODE_RE.test(code)) return null;
  const chars = code.slice(2);
  return Object.fromEntries(FIELDS.map((f, i) => [f.id, (f.options[B36.indexOf(chars[i])] || f.options[0]).id]));
}
/** @param {unknown} ref */
export const isCustomRef = (ref) => decodeConfig(ref) !== null;

/** Valeur d'option → couleur (teint, yeux, cheveux, tenue). @param {string} field @param {string} option */
export const colorOf = (field, option) => /** @type {string} */ (fieldById(field)?.options.find((o) => o.id === option)?.color || '#888');

/**
 * Avatar aléatoire parmi les options GRATUITES (traits physiques variés, tenue de base).
 * @param {() => number} [rand]
 * @returns {AvatarConfig}
 */
export function randomConfig(rand = Math.random) {
  return Object.fromEntries(FIELDS.map((f) => {
    let free = f.options.filter((o) => !o.price && !o.badge);
    if (f.id === 'headwear' || f.id === 'marks') free = rand() < 0.7 ? free.slice(0, 1) : free; // la plupart du temps : rien
    if (f.id === 'facial') free = rand() < 0.75 ? free.slice(0, 1) : free;
    return [f.id, free[Math.floor(rand() * free.length)].id];
  }));
}
