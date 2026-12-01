// @ts-check
// Index des avatars de CAP Études : une entrée par image de public/assets/avatars/<catégorie>/<id>.webp.
// Pour AJOUTER un avatar : déposer l'image (WebP ou PNG carré, ≥ 192 px) dans le dossier de sa catégorie,
// puis ajouter une ligne dans AVATARS. Pour REMPLACER une image : écraser le fichier (même nom), rien d'autre.
// Un avatar est enregistré dans le profil sous la forme « p:<id> » (ou un emoji pour les avatars historiques).
// Module PUR (aucun DOM) : utilisé par l'appli élève, l'appli parents, les ligues simulées et les tests.

/** @typedef {import('../types').Avatar} Avatar */
/** @typedef {import('../types').AvatarCategory} AvatarCategory */
/** @typedef {import('../types').AccountRole} AccountRole */

import { isCustomRef } from './avatar-builder.js';

const BASE = 'assets/avatars';

/** Catégories, dans l'ordre d'affichage des onglets. */
/** @type {{ id: AvatarCategory, label: string, emoji: string }[]} */
export const AVATAR_CATEGORIES = [
  { id: 'portraits', label: 'Portraits', emoji: '🧑' },
  { id: 'animaux', label: 'Animaux', emoji: '🦊' },
  { id: 'super-heros', label: 'Super-héros', emoji: '🦸' },
  { id: 'football', label: 'Football', emoji: '⚽' },
  { id: 'histoire-sciences', label: 'Histoire & sciences', emoji: '🔭' },
  { id: 'concepts', label: 'Concepts', emoji: '🔮' },
  { id: 'pop-culture', label: 'Pop culture', emoji: '🎮' },
];

/**
 * [id, libellé, rôles mis en avant] par catégorie. Sans rôle : proposé à tous, mis en avant pour personne.
 * @type {Record<AvatarCategory, Array<[string, string, AccountRole[]?]>>}
 */
const DATA = {
  portraits: [
    ['lyceen-lunettes', 'Lycéen curieux', ['eleve']], ['frange-lilas', 'Frange & pull lilas', ['eleve']],
    ['boucles-rousses', 'Boucles rousses', ['eleve', 'parent']], ['sweat-prune', 'Sweat prune', ['eleve']],
    ['veste-jean', 'Veste en jean', ['parent']], ['col-roule', 'Col roulé', ['parent']],
    ['blouson-cuir', 'Blouson de cuir', ['eleve']], ['sweat-noir', 'Sweat noir', ['eleve', 'parent']],
  ],
  animaux: [
    ['renard', 'Renard', ['eleve']], ['chat', 'Chat bleu', ['eleve']], ['hibou', 'Hibou', ['eleve', 'parent']],
    ['panda', 'Panda', ['eleve']], ['loup', 'Loup', ['eleve']], ['ours', 'Ours', ['eleve', 'parent']],
  ],
  'super-heros': [
    ['eclair', 'Super Éclair', ['eleve']], ['heroine-etoile', 'Héroïne étoile', ['eleve']], ['armure-rouge', 'Armure rouge', ['eleve']],
    ['jade-masquee', 'Jade masquée', ['eleve']], ['chevalier-noir', 'Chevalier noir'], ['flash-orange', 'Flash orange', ['eleve']],
    ['inventeur-masque', 'Inventeur masqué'],
  ],
  football: [
    ['foot-meneuse', 'Meneuse de jeu', ['eleve']], ['foot-numero10', 'Numéro 10', ['eleve']], ['foot-attaquante', 'Attaquante', ['eleve']],
    ['foot-milieu', 'Milieu', ['eleve']], ['foot-defenseur', 'Défenseur'], ['foot-capitaine', 'Capitaine'],
    ['foot-arbitre', 'Arbitre', ['parent']], ['foot-coach', 'Coach', ['parent']],
  ],
  'histoire-sciences': [
    ['einstein', 'Albert Einstein', ['parent']], ['curie', 'Marie Curie', ['parent']], ['leonard', 'Léonard de Vinci', ['parent']],
    ['tesla', 'Nikola Tesla', ['parent']], ['cleopatre', 'Cléopâtre', ['parent']], ['darwin', 'Charles Darwin', ['parent']],
  ],
  concepts: [
    ['grimoire', 'Grimoire', ['parent']], ['cosmos', 'Cosmos', ['parent']], ['nature', 'Nature', ['parent']],
    ['eau', 'Eau'], ['feu', 'Feu'], ['air', 'Air'], ['esprit', 'Esprit', ['parent']], ['atomes', 'Atomes'], ['science', 'Science'],
  ],
  'pop-culture': [
    ['etudiant', 'Étudiant CAP', ['eleve']], ['cyber', 'Cyber-gamer', ['eleve']], ['ninja', 'Ninja', ['eleve']],
    ['astronaute', 'Astronaute', ['eleve', 'parent']], ['magicienne', 'Magicienne'], ['archer', 'Archer'], ['elfe', 'Elfe'],
    ['chevalier', 'Chevalier'], ['pilote', 'Pilote spatial'], ['cyborg', 'Cyborg'], ['mecano', 'Mécano'],
    ['createur', 'Créateur tech', ['parent']], ['mage-capuche', 'Mage à capuche'],
  ],
};

/** Catalogue complet (ordre : catégories puis ordre d'apparition). */
/** @type {Avatar[]} */
export const AVATARS = AVATAR_CATEGORIES.flatMap(({ id: category }) => DATA[category].map(([id, label, roles]) => ({
  id, label, category, src: `${BASE}/${category}/${id}.webp`, roles: roles || [],
})));

/** @type {Map<string, Avatar>} */
const BY_ID = new Map(AVATARS.map((a) => [a.id, a]));
export const PORTRAIT_KEYS = AVATARS.map((a) => a.id);

/** Avatars emoji historiques (toujours acceptés, proposés dans l'onglet « Emojis » côté élève). */
export const EMOJI_AVATARS = ['🦊', '🐼', '🦉', '🐯', '🐬', '🦄', '🐢', '🐙', '🦁', '🐧', '🚀', '⚽', '🥅', '🏆', '👟', '🧤', '🦅', '🐺'];

/** Avatar attribué automatiquement si aucun choix n'est fait. */
/** @type {Record<AccountRole, string>} */
export const DEFAULT_AVATARS = { eleve: 'p:renard', parent: 'p:hibou' };
export const DEFAULT_AVATAR = DEFAULT_AVATARS.eleve;

/** Avatar du catalogue désigné par « p:<id> », ou null. @param {unknown} ref */
export function avatarById(ref) {
  const m = typeof ref === 'string' ? /^p:([a-z0-9-]{1,40})$/.exec(ref) : null;
  return (m && BY_ID.get(m[1])) || null;
}
/** @param {unknown} ref */
export const portraitKey = (ref) => avatarById(ref)?.id ?? null;
/** @param {unknown} ref */
export const isPortrait = (ref) => avatarById(ref) !== null || isCustomRef(ref);
/** Chemin de l'image (relatif à public/) d'un id du catalogue. @param {string} id */
export const portraitUrl = (id) => BY_ID.get(id)?.src || `${BASE}/animaux/renard.webp`;
/** Nom lisible (lecteurs d'écran, aperçu). @param {unknown} ref */
export const avatarName = (ref) => (isCustomRef(ref) ? 'Mon avatar personnalisé' : avatarById(ref)?.label ?? String(ref || ''));
/** Catégorie d'un avatar ('emoji' pour un emoji). @param {unknown} ref */
export const avatarCollection = (ref) => (isCustomRef(ref) ? 'perso' : avatarById(ref)?.category ?? 'emoji');

/** Avatars mis en avant pour un type de compte (les autres restent accessibles). @param {AccountRole} role */
export const featuredFor = (role) => AVATARS.filter((a) => a.roles.includes(role));

/** Recherche simple (sans accents ni majuscules) sur le libellé et la catégorie. @param {string} q */
export function searchAvatars(q) {
  const norm = (/** @type {string} */ t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const n = norm(q.trim());
  if (!n) return AVATARS;
  const cat = (/** @type {AvatarCategory} */ c) => AVATAR_CATEGORIES.find((x) => x.id === c)?.label || c;
  return AVATARS.filter((a) => norm(`${a.label} ${cat(a.category)} ${a.id}`).includes(n));
}

/**
 * Valeur sûre à enregistrer : portrait connu (« p:<id> ») ou emoji court ; sinon `fallback`.
 * @param {unknown} ref
 * @param {string} [fallback]
 */
export function sanitizeAvatar(ref, fallback = '🦊') {
  if (isPortrait(ref)) return /** @type {string} */ (ref);
  if (typeof ref === 'string' && ref && !ref.startsWith('p:') && !/[<>"'&]/.test(ref) && [...ref].length <= 4) return ref;
  return fallback;
}
