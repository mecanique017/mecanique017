// Icônes 3D de CAP Études (planches fournies, détourées en WebP transparent 192 px dans img/icons3d/).
// Principe : l'interface continue d'utiliser des emojis ; ico() remplace automatiquement un emoji connu
// par son icône 3D. Repli sur l'emoji si le réglage « Emojis » est choisi ou si l'image ne charge pas.
// Charte personnalisable : style « pastille » (fond teinté par la couleur du thème), « 3D seule » ou « emojis ».
import { h } from './dom.js';
import { getState } from '../core/state.js';

/** Catalogue : clé → { nom lisible, emoji de repli }. */
export const ICONS = {
  'crayon': ['Crayon', '✏️'], 'livre-ouvert': ['Livre ouvert', '📖'], 'toque': ['Toque de diplômé', '🎓'],
  'notes-loupe': ['Notes et loupe', '🔍'], 'cerveau': ['Cerveau', '🧠'], 'horloge': ['Horloge', '⏰'],
  'medaillon-idee': ['Médaillon idée', '💡'], 'cahier-crayon': ['Cahier et crayon', '📝'], 'dossier-crayon': ['Dossier', '🗂️'],
  'ampoule': ['Ampoule', '💡'], 'sac-a-dos': ['Sac à dos', '🎒'], 'globe': ['Globe', '🌍'],
  'trophees-or': ['Trophées', '🏆'], 'geometrie': ['Règle et rapporteur', '📏'], 'palette': ['Palette', '🎨'],
  'musique': ['Notes de musique', '🎶'], 'microscope': ['Microscope', '🔬'], 'diplome': ['Diplôme', '🎓'],
  'trophee-argent': ['Coupe d’argent', '🥈'], 'sifflet': ['Sifflet', '📣'], 'rouleau-peinture': ['Rouleau de peinture', '🖌️'],
  'casque-vr': ['Casque de réalité virtuelle', '🥽'], 'calculatrice': ['Calculatrice', '🧮'], 'checklist': ['Liste cochée', '✅'],
  'progression': ['Progression', '📈'], 'cible': ['Cible', '🎯'], 'recyclage': ['Recyclage', '♻️'],
  'equerre-compas': ['Équerre et compas', '📐'], 'livre-histoire': ['Livre d’histoire', '📜'], 'atome': ['Atome', '⚛️'],
  'medaille': ['Médaille', '🏅'], 'fiole': ['Fiole', '⚗️'], 'carte-loupe': ['Carte et loupe', '🗺️'],
  'carte': ['Carte du monde', '🗺️'], 'adn': ['ADN', '🧬'], 'cle-de-sol': ['Clé de sol', '🎼'],
};

/** Emoji (sans sélecteur de variante) → icône 3D. Couvre matières, chapitres, accueil, jeux, succès. */
const BY_EMOJI = {
  // Matières
  '🇫🇷': 'cahier-crayon', '📐': 'equerre-compas', '🔬': 'microscope', '🏛': 'livre-histoire', '🇬🇧': 'livre-ouvert',
  '⚽': 'sifflet', '✨': 'dossier-crayon', '🦉': 'cerveau', '📊': 'progression',
  // Chapitres et notions
  '🧮': 'calculatrice', '🔢': 'calculatrice', '➗': 'calculatrice', '📏': 'geometrie', '🔺': 'equerre-compas',
  '🌍': 'globe', '🌎': 'globe', '🌏': 'globe', '🗺': 'carte-loupe', '🏰': 'livre-histoire', '📜': 'livre-histoire', '🏙': 'carte',
  '🧬': 'adn', '⚗': 'fiole', '🧪': 'fiole', '⚛': 'atome', '🎨': 'palette', '🖌': 'rouleau-peinture',
  '🎵': 'cle-de-sol', '🎼': 'cle-de-sol', '🎶': 'musique', '🎧': 'musique', '📉': 'progression', '📈': 'progression',
  '🕒': 'horloge', '⏱': 'horloge', '⏰': 'horloge', '⌛': 'horloge', '🏹': 'cible', '🎯': 'cible',
  '📖': 'livre-ouvert', '📘': 'livre-ouvert', '📚': 'livre-ouvert', '✏': 'crayon', '✍': 'crayon', '📝': 'cahier-crayon',
  '🧠': 'cerveau', '💡': 'ampoule', '🔍': 'notes-loupe', '🔎': 'notes-loupe', '🥽': 'casque-vr',
  // Parcours, révisions, récompenses
  '🎓': 'diplome', '🏆': 'trophees-or', '🥇': 'trophees-or', '🥈': 'trophee-argent', '🏅': 'medaille',
  '🔁': 'recyclage', '🤝': 'medaille', '🏫': 'sac-a-dos', '♻': 'recyclage', '📅': 'checklist', '✅': 'checklist', '📋': 'checklist', '⚡': 'horloge',
  '🛍': 'sac-a-dos', '🎒': 'sac-a-dos', '🚀': 'toque',
  // Barre d'onglets
  '🏠': 'sac-a-dos', '🎮': 'casque-vr', '👪': 'checklist',
};

/** Icône conseillée par matière (y compris celles des modules IA). */
export const SUBJECT_ICON = {
  francais: 'cahier-crayon', maths: 'equerre-compas', sciences: 'microscope', 'histoire-geo': 'globe', anglais: 'livre-ouvert',
  perso: 'dossier-crayon', civisme: 'medaille', 'physique-chimie': 'fiole', svt: 'adn', culture: 'cerveau',
  'Culture générale': 'cerveau',
  'Français': 'cahier-crayon', 'Mathématiques': 'calculatrice', 'Sciences': 'microscope', 'Histoire-Géographie': 'globe', 'Sciences et technologie': 'microscope', 'Enseignement moral et civique': 'livre-histoire', 'Anglais': 'livre-ouvert',
  'Physique-chimie': 'fiole', 'SVT': 'adn', 'SES': 'progression', 'Philosophie': 'cerveau', 'Arts plastiques': 'palette', 'Musique': 'cle-de-sol',
};

export const ICON_STYLES = [
  ['pastille', '3D sur pastille (couleur du thème)'],
  ['3d', '3D seule'],
  ['emoji', 'Emojis'],
];
export const iconStyle = () => getState().settings?.iconStyle || 'pastille';
export const iconUrl = (key) => `img/icons3d/${key}.webp`;

/** Clé d'icône pour une valeur : clé du catalogue, ou emoji connu. */
export function iconKey(v) {
  if (!v) return null;
  if (ICONS[v]) return v;
  return BY_EMOJI[String(v).replace(/️/g, '')] || null;
}

const TAGS = { '': 'span.emoji', big: 'span.emoji.big', hero: 'div.hero-emoji', tab: 'span.ico', inline: 'span.ico-inline' };

/**
 * Icône (3D si possible, sinon emoji), décorative : le texte voisin porte le sens.
 * @param {string} v emoji ou clé du catalogue
 * @param {'' | 'big' | 'hero' | 'tab' | 'inline'} [variant]
 */
export function ico(v, variant = '') {
  const tag = TAGS[variant] ?? TAGS[''];
  const key = iconKey(v);
  const fallback = ICONS[v]?.[1] || v || '';
  if (!key || iconStyle() === 'emoji') return h(tag, fallback);
  const box = h(tag, { class: 'i3d', 'aria-hidden': 'true' });
  const img = h('img', { src: iconUrl(key), alt: '', width: 96, height: 96, decoding: 'async', draggable: 'false' });
  img.addEventListener('error', () => { box.classList.remove('i3d'); box.textContent = fallback; }, { once: true });
  box.append(img);
  return box;
}

/** Icône d'un chapitre : icône choisie (modules), sinon son emoji. */
export const chapterIco = (ch, variant = '') => ico(ch?.icon || ch?.emoji || '📘', variant);

/** Applique le style d'icônes sur <html> (pastille / 3d / emoji). */
export function applyIconStyle() {
  document.documentElement.dataset.icons = iconStyle();
}

/**
 * Sélecteur d'icône pour un module (groupe de boutons radio accessible).
 * @param {string | null} selected
 * @param {(key: string | null) => void} onPick  null = automatique (selon la matière)
 */
export function iconPicker(selected, onPick) {
  const name = 'icon-' + Math.random().toString(36).slice(2, 7);
  const opt = (key, label, content) => h('label.icon-opt', { title: label },
    h('input', { type: 'radio', name, value: key || '', checked: (selected || null) === key, onchange: () => onPick(key) }),
    content, h('span.sr-only', label));
  return h('div.icon-picker', { role: 'radiogroup', 'aria-label': 'Icône du module' },
    opt(null, 'Automatique (selon la matière)', h('span.icon-auto', 'Auto')),
    Object.entries(ICONS).map(([k, [label]]) => opt(k, label, h('img', { src: iconUrl(k), alt: '', width: 48, height: 48, loading: 'lazy' }))));
}

/** Galerie de toutes les icônes (page Réglages). */
export function iconGallery() {
  return h('div.icon-gallery', Object.entries(ICONS).map(([k, [label]]) =>
    h('figure', h('span.i3d.emoji', { 'aria-hidden': 'true' }, h('img', { src: iconUrl(k), alt: '', width: 64, height: 64, loading: 'lazy' })), h('figcaption', label))));
}
