// Clavier AZERTY complet intégré à l'appli (lettres, majuscules, accents, ponctuation, effacer, espace).
// Pourquoi : sur iPhone, toucher une touche d'accent fait perdre le focus au champ et referme le clavier
// du téléphone ; l'élève se retrouve avec les seuls accents. Le clavier de l'appli reste toujours affiché
// et écrit dans le champ actif sans jamais lui retirer le focus.
// Réglage « Clavier du téléphone » : on revient au clavier système (avec la rangée d'accents en complément).
import { h } from './dom.js';
import { getState, setSetting } from '../core/state.js';

const ROWS = [
  ['a', 'z', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['q', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm'],
  ['⇧', 'w', 'x', 'c', 'v', 'b', 'n', '⌫'],
  ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'û', 'ù', 'œ'],
  ['’', '-', ',', '.', ' ', '?', '!'],
];
const LABELS = { '⇧': 'Majuscule', '⌫': 'Effacer', ' ': 'Espace', '’': 'Apostrophe', '-': 'Trait d’union' };

/** Écran tactile (téléphone, tablette) : le clavier de l'appli est utilisé par défaut. */
export const isTouch = () => typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
/** 'app' (clavier de l'appli) ou 'system' (clavier du téléphone / de l'ordinateur). */
export const keyboardMode = () => getState().settings.keyboard || (isTouch() ? 'app' : 'system');

/** Insère du texte (ou efface) à la position du curseur, puis prévient l'appli comme une vraie saisie. */
function edit(f, key) {
  const v = f.value;
  let s = f.selectionStart ?? v.length;
  let e = f.selectionEnd ?? s;
  if (key === '⌫') {
    if (s === e && s > 0) s -= 1;
    f.value = v.slice(0, s) + v.slice(e);
    e = s;
  } else {
    if (f.maxLength > 0 && v.length - (e - s) + key.length > f.maxLength) return;
    f.value = v.slice(0, s) + key + v.slice(e);
    e = s = s + key.length;
  }
  try { f.setSelectionRange(s, e); } catch { /* type sans sélection */ }
  f.dispatchEvent(new Event('input', { bubbles: true }));
}

/**
 * @param {HTMLInputElement[] | HTMLTextAreaElement[]} fields champs pilotés par le clavier
 * @param {{ full?: boolean }} [opts] full=false → seulement la rangée d'accents (clavier physique)
 */
export function frKeyboard(fields, opts = {}) {
  let target = fields.find((f) => !f.value) || fields[0];
  let shift = false;
  const app = keyboardMode() === 'app' && opts.full !== false;
  for (const f of fields) {
    f.addEventListener('focus', () => { target = f; });
    // Clavier de l'appli : le clavier du téléphone ne s'ouvre pas (le curseur reste visible).
    if (!f.dataset.im) f.dataset.im = f.getAttribute('inputmode') || 'text';
    f.setAttribute('inputmode', app ? 'none' : f.dataset.im);
  }
  const rows = app ? ROWS : [ROWS[3].concat('’')];
  const keys = [];
  const press = (k) => {
    const f = fields.includes(document.activeElement) ? document.activeElement : target;
    if (!f || f.disabled) return;
    if (k === '⇧') { shift = !shift; render(); return; }
    edit(f, shift ? k.toUpperCase() : k);
    if (shift) { shift = false; render(); }
    if (document.activeElement !== f) f.focus({ preventScroll: true });
  };
  const render = () => keys.forEach(([b, k]) => {
    if (k.length === 1 && k !== '⇧' && k.toUpperCase() !== k) b.textContent = shift ? k.toUpperCase() : k;
    if (k === '⇧') b.setAttribute('aria-pressed', String(shift));
  });
  const board = h('div.kbd', { class: app ? 'full' : 'accents-only', role: 'group', 'aria-label': app ? 'Clavier' : 'Lettres accentuées' },
    rows.map((row) => h('div.kbd-row', row.map((k) => {
      const b = h('button.key', {
        type: 'button', 'aria-label': LABELS[k] || null, 'data-k': k,
        // On agit dès l'appui et on bloque le transfert du focus : le champ garde son curseur.
        onpointerdown: (e) => { e.preventDefault(); press(k); },
        // Activation au clavier physique / lecteur d'écran (pas de pointeur).
        onclick: (e) => { if (e.detail === 0) press(k); },
      }, k === ' ' ? 'espace' : k);
      keys.push([b, k]);
      return b;
    }))));
  const toggle = opts.full === false ? null : h('button.btn.ghost.small.kbd-toggle', {
    type: 'button',
    onclick: () => {
      setSetting('keyboard', app ? 'system' : 'app');
      opts.onModeChange?.();
      if (app) target?.focus(); // retour au clavier du téléphone : il s'ouvre tout de suite
    },
  }, app ? '📱 Utiliser le clavier du téléphone' : '⌨️ Utiliser le clavier de l’appli');
  return h('div.kbd-wrap', board, toggle);
}
