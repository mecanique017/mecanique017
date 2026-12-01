// @ts-check
// Avatars 3D de CAP Études (portraits WebP 192 px dans img/avatars/), groupés en collections.
// Un avatar est enregistré sous forme de texte : un emoji (« 🦊 ») ou un portrait (« p:renard »).
// Module PUR (aucun DOM) : utilisé par l'appli, les ligues simulées et les tests.

/** @typedef {{ key: string, name: string }} Portrait */
/** @typedef {{ id: string, name: string, emoji: string, items: Portrait[] }} AvatarCollection */

/** @type {AvatarCollection[]} */
export const AVATAR_COLLECTIONS = [
  { id: 'animaux', name: 'Animaux stylés', emoji: '🦊', items: [
    { key: 'renard', name: 'Renard' }, { key: 'chat', name: 'Chat bleu' }, { key: 'hibou', name: 'Hibou' },
    { key: 'panda', name: 'Panda' }, { key: 'loup', name: 'Loup' }, { key: 'ours', name: 'Ours' }] },
  { id: 'cap', name: 'Héros CAP', emoji: '🎓', items: [
    { key: 'etudiant', name: 'Étudiant CAP' }, { key: 'cyber', name: 'Cyber-gamer' }, { key: 'chevalier', name: 'Chevalier' },
    { key: 'eclair', name: 'Super Éclair' }] },
  { id: 'foot', name: 'Foot', emoji: '⚽', items: [
    { key: 'foot-meneuse', name: 'Meneuse de jeu' }, { key: 'foot-coach', name: 'Coach' }, { key: 'foot-arbitre', name: 'Arbitre' },
    { key: 'foot-defenseur', name: 'Défenseur' }, { key: 'foot-capitaine', name: 'Capitaine' }, { key: 'foot-numero10', name: 'Numéro 10' },
    { key: 'foot-milieu', name: 'Milieu' }, { key: 'foot-attaquante', name: 'Attaquante' }] },
  { id: 'heros', name: 'Super-héros', emoji: '🦸', items: [
    { key: 'heroine-etoile', name: 'Héroïne étoile' }, { key: 'armure-rouge', name: 'Armure rouge' }, { key: 'jade-masquee', name: 'Jade masquée' },
    { key: 'chevalier-noir', name: 'Chevalier noir' }, { key: 'flash-orange', name: 'Flash orange' }, { key: 'inventeur-masque', name: 'Inventeur masqué' }] },
  { id: 'aventure', name: 'Aventuriers', emoji: '🏹', items: [
    { key: 'magicienne', name: 'Magicienne' }, { key: 'archer', name: 'Archer' }, { key: 'pilote', name: 'Pilote spatial' },
    { key: 'elfe', name: 'Elfe' }, { key: 'cyborg', name: 'Cyborg' }, { key: 'mecano', name: 'Mécano' },
    { key: 'astronaute', name: 'Astronaute' }, { key: 'ninja', name: 'Ninja' }, { key: 'createur', name: 'Créateur tech' }, { key: 'mage-capuche', name: 'Mage à capuche' }] },
  { id: 'savants', name: 'Grands esprits', emoji: '🔭', items: [
    { key: 'leonard', name: 'Léonard de Vinci' }, { key: 'einstein', name: 'Albert Einstein' }, { key: 'curie', name: 'Marie Curie' },
    { key: 'tesla', name: 'Nikola Tesla' }, { key: 'cleopatre', name: 'Cléopâtre' }, { key: 'darwin', name: 'Charles Darwin' }] },
  { id: 'emblemes', name: 'Emblèmes', emoji: '🔮', items: [
    { key: 'eau', name: 'Eau' }, { key: 'feu', name: 'Feu' }, { key: 'nature', name: 'Nature' },
    { key: 'air', name: 'Air' }, { key: 'esprit', name: 'Esprit' }, { key: 'grimoire', name: 'Grimoire' },
    { key: 'atomes', name: 'Atomes' }, { key: 'cosmos', name: 'Cosmos' }, { key: 'science', name: 'Science' }] },
];

/** Avatars emoji gratuits (historiques). */
export const EMOJI_AVATARS = ['🦊', '🐼', '🦉', '🐯', '🐬', '🦄', '🐢', '🐙', '🦁', '🐧', '🚀', '⚽', '🥅', '🏆', '👟', '🧤', '🦅', '🐺'];

/** @type {Map<string, Portrait & { collection: string }>} */
const BY_KEY = new Map(AVATAR_COLLECTIONS.flatMap((c) => c.items.map((p) => [p.key, { ...p, collection: c.id }])));
export const PORTRAIT_KEYS = [...BY_KEY.keys()];

/** Avatar par défaut à l'inscription. */
export const DEFAULT_AVATAR = 'p:renard';

/** @param {unknown} id */
export const portraitKey = (id) => {
  const m = typeof id === 'string' ? /^p:([a-z0-9-]{1,30})$/.exec(id) : null;
  return m && BY_KEY.has(m[1]) ? m[1] : null;
};
/** @param {unknown} id */
export const isPortrait = (id) => portraitKey(id) !== null;
/** @param {string} key */
export const portraitUrl = (key) => `img/avatars/${key}.webp`;
/** Nom lisible d'un avatar (pour les lecteurs d'écran). @param {unknown} id */
export const avatarName = (id) => {
  const k = portraitKey(id);
  return k ? /** @type {Portrait} */ (BY_KEY.get(k)).name : String(id || '');
};
/** Collection d'un avatar (onglet ouvert par défaut dans le sélecteur). @param {unknown} id */
export const avatarCollection = (id) => {
  const k = portraitKey(id);
  return k ? /** @type {{ collection: string }} */ (BY_KEY.get(k)).collection : 'emoji';
};
/** Valeur sûre : portrait connu, ou emoji/texte court ; sinon l'avatar par défaut. @param {unknown} id */
export const sanitizeAvatar = (id, fallback = '🦊') => {
  if (isPortrait(id)) return /** @type {string} */ (id);
  if (typeof id === 'string' && id && !id.startsWith('p:') && [...id].length <= 4) return id;
  return fallback;
};
