// Avatars : affichage rond (avatarVisual), champ « Mon avatar » (avatarField) et modale de sélection
// (openAvatarModal) avec suggestions selon le type de compte, onglets par catégorie, recherche,
// aperçu et validation. Utilisé par l'inscription, « Mon profil » (élève) et l'appli Parents.
import { h } from './dom.js';
import {
  AVATARS, AVATAR_CATEGORIES, EMOJI_AVATARS, DEFAULT_AVATARS, avatarById, avatarName, avatarCollection, featuredFor, searchAvatars, sanitizeAvatar,
} from '../content/avatars.js';
import { decodeConfig } from '../content/avatar-builder.js';
import { renderAvatar } from './avatar-render.js';

const ROLE_LABEL = { eleve: 'élève', parent: 'parent' };

/**
 * Visuel d'un avatar : <img> rond pour un portrait, texte pour un emoji.
 * @param {string} ref « p:<id> » ou emoji
 * @param {string} [base] préfixe de chemin (« ../ » depuis l'appli parents)
 * @param {{ size?: number, lazy?: boolean }} [opts]
 */
export function avatarVisual(ref, base = '', opts = {}) {
  const custom = decodeConfig(ref);
  if (custom) { const s = renderAvatar(custom, { size: opts.size || 96 }); s.classList.add('av-img'); s.setAttribute('aria-hidden', 'true'); return s; }
  const a = avatarById(ref);
  if (!a) return document.createTextNode(ref || '🦊');
  const size = opts.size || 96;
  const img = h('img.av-img', {
    src: base + a.src, alt: '', width: size, height: size, decoding: 'async', draggable: 'false', loading: opts.lazy ? 'lazy' : null,
  });
  img.addEventListener('error', () => img.replaceWith(document.createTextNode('🦊')), { once: true });
  return img;
}

/** Bloc d'aperçu : grand avatar rond + nom + catégorie. */
function previewBlock(ref, base, hint) {
  const a = avatarById(ref);
  const cat = a ? AVATAR_CATEGORIES.find((c) => c.id === a.category) : decodeConfig(ref) ? { emoji: '🧑‍🎨', label: 'Créé avec le créateur d’avatar' } : null;
  return h('div.av-preview', { 'aria-live': 'polite' },
    h('span.avatar-jersey.big.has-portrait', { role: 'img', 'aria-label': `Avatar ${avatarName(ref)}` }, avatarVisual(ref, base, { size: 192 })),
    h('div', h('small.muted', hint || 'Aperçu'), h('strong', avatarName(ref)), cat ? h('small.muted', `${cat.emoji} ${cat.label}`) : null));
}

/**
 * Modale de choix d'avatar. Résout avec l'avatar validé, ou null si l'utilisateur annule.
 * @param {{ value?: string, role?: 'eleve'|'parent', base?: string, extraEmojis?: string[], title?: string, custom?: string, creatorHref?: string }} [opts]
 * @returns {Promise<string|null>}
 */
export function openAvatarModal(opts = {}) {
  const role = opts.role || 'eleve';
  const base = opts.base || '';
  let current = sanitizeAvatar(opts.value, DEFAULT_AVATARS[role]);
  let query = '';
  const tabs = [
    { id: 'suggestions', label: `Suggestions ${ROLE_LABEL[role]}`, emoji: '⭐', list: () => featuredFor(role).map((a) => `p:${a.id}`) },
    { id: 'tous', label: 'Tous', emoji: '🗂️', list: () => AVATARS.map((a) => `p:${a.id}`) },
    ...AVATAR_CATEGORIES.map((c) => ({ id: c.id, label: c.label, emoji: c.emoji, list: () => AVATARS.filter((a) => a.category === c.id).map((a) => `p:${a.id}`) })),
    ...(opts.custom ? [{ id: 'perso', label: 'Mon avatar', emoji: '🧑‍🎨', list: () => [opts.custom] }] : []),
    ...(role === 'eleve' ? [{ id: 'emoji', label: 'Emojis', emoji: '😀', list: () => [...new Set([...EMOJI_AVATARS, ...(opts.extraEmojis || [])])] }] : []),
  ];
  // Onglet de départ : les suggestions du rôle, sauf si l'avatar actuel n'y figure pas (on ouvre alors sa catégorie).
  const inSuggestions = tabs[0].list().includes(current);
  let tab = !inSuggestions && tabs.some((t) => t.id === avatarCollection(current)) ? avatarCollection(current) : 'suggestions';

  const preview = h('div');
  const tabBar = h('div.chips.av-tabs', { role: 'tablist', 'aria-label': 'Catégories d’avatars' });
  const grid = h('div.av-grid', { role: 'radiogroup', 'aria-label': 'Avatars' });
  const empty = h('p.muted.av-empty', { hidden: true }, 'Aucun avatar ne correspond à ta recherche.');
  const search = h('input.text.av-search', {
    type: 'search', placeholder: '🔍 Rechercher (renard, Einstein, foot…)', 'aria-label': 'Rechercher un avatar', autocomplete: 'off',
    oninput: (e) => { query = e.target.value; renderTabs(); renderGrid(); },
  });

  const renderPreview = () => preview.replaceChildren(previewBlock(current, base, role === 'parent' ? 'Aperçu de votre avatar' : 'Aperçu de ton avatar'));
  const renderTabs = () => {
    tabBar.hidden = !!query.trim();
    tabBar.replaceChildren(...tabs.map((t) => h('button.chip', {
      type: 'button', role: 'tab', 'aria-selected': String(t.id === tab), class: t.id === tab ? 'selected' : '',
      onclick: () => { tab = t.id; renderTabs(); renderGrid(); },
    }, `${t.emoji} ${t.label}`)));
  };
  const renderGrid = () => {
    const ids = query.trim() ? searchAvatars(query).map((a) => `p:${a.id}`) : tabs.find((t) => t.id === tab).list();
    empty.hidden = ids.length > 0;
    grid.replaceChildren(...ids.map((ref) => {
      const on = ref === current;
      const portrait = !!avatarById(ref) || !!decodeConfig(ref);
      return h('button.avatar-pick', {
        type: 'button', role: 'radio', 'aria-checked': String(on), 'aria-label': avatarName(ref), title: avatarName(ref), 'data-ref': ref,
        class: `${on ? 'selected' : ''} ${portrait ? 'portrait' : ''}`,
        onclick: () => { current = ref; renderPreview(); grid.querySelectorAll('.avatar-pick').forEach((b) => { const sel = b.dataset.ref === ref; b.classList.toggle('selected', sel); b.setAttribute('aria-checked', String(sel)); }); },
      }, portrait ? avatarVisual(ref, base, { size: 96, lazy: true }) : ref);
    }));
  };

  return new Promise((resolve) => {
    let result = null;
    const dlg = h('dialog.av-modal', { 'aria-labelledby': 'av-modal-title' },
      h('form.av-modal-inner', { method: 'dialog', onsubmit: (e) => { e.preventDefault(); result = current; close(); } },
        h('header.av-modal-head',
          h('h2', { id: 'av-modal-title' }, opts.title || 'Choisir un avatar'),
          h('button.av-close', { type: 'button', 'aria-label': 'Fermer sans changer', onclick: () => close() }, '✕')),
        preview, search, tabBar, empty, grid,
        h('footer.av-modal-foot',
          opts.creatorHref ? h('a.btn.ghost.av-creator-link', { href: opts.creatorHref, onclick: () => close() }, '🧑‍🎨 Créer le mien') : null,
          h('button.btn.ghost', { type: 'button', onclick: () => close() }, 'Annuler'),
          h('button.btn.primary', { type: 'submit' }, 'Valider cet avatar'))));
    const close = () => {
      if (dlg.open && typeof dlg.close === 'function') dlg.close(); else dlg.remove();
    };
    dlg.addEventListener('close', () => { dlg.remove(); document.body.classList.remove('modal-open'); resolve(result); });
    dlg.addEventListener('cancel', () => { result = null; }); // touche Échap
    dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); }); // clic sur le fond
    renderPreview(); renderTabs(); renderGrid();
    document.body.append(dlg);
    document.body.classList.add('modal-open');
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else { dlg.setAttribute('open', ''); dlg.classList.add('fallback'); }
    grid.querySelector('.selected')?.scrollIntoView({ block: 'nearest' });
  });
}

/**
 * Champ « avatar » pour un formulaire : aperçu + bouton « Changer d'avatar » qui ouvre la modale.
 * Un avatar par défaut est attribué d'office (le formulaire est toujours valide).
 * @param {{ value?: string, role?: 'eleve'|'parent', base?: string, extraEmojis?: string[], label?: string, custom?: string, creatorHref?: string, onChange?: (ref: string) => void }} [opts]
 * @returns {HTMLElement & { value: string }}
 */
export function avatarField(opts = {}) {
  const role = opts.role || 'eleve';
  let value = sanitizeAvatar(opts.value, DEFAULT_AVATARS[role]);
  const box = h('div.av-field');
  const render = () => box.replaceChildren(
    previewBlock(value, opts.base || '', opts.label || 'Ton avatar'),
    h('button.btn.secondary.av-change', {
      type: 'button',
      onclick: async () => {
        const picked = await openAvatarModal({ value, role, base: opts.base, extraEmojis: opts.extraEmojis, custom: opts.custom, creatorHref: opts.creatorHref });
        if (picked && picked !== value) { value = picked; render(); opts.onChange?.(value); }
        box.querySelector('.av-change')?.focus();
      },
    }, '🎨 Changer d’avatar'),
    ...(opts.creatorHref ? [h('a.btn.ai.av-creator', { href: opts.creatorHref }, '🧑‍🎨 Créateur d’avatar')] : [])); // (replaceChildren afficherait « null »)
  render();
  Object.defineProperty(box, 'value', { get: () => value });
  return /** @type {HTMLElement & { value: string }} */ (box);
}
