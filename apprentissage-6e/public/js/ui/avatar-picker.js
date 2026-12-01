// Affichage et choix de l'avatar (portraits 3D par collections + emojis), pour l'inscription et « Mon profil ».
import { h } from './dom.js';
import { AVATAR_COLLECTIONS, EMOJI_AVATARS, portraitKey, portraitUrl, avatarName, avatarCollection } from '../content/avatars.js';

/**
 * Visuel d'un avatar : <img> rond pour un portrait, texte pour un emoji.
 * @param {string} id  « p:clé » ou emoji
 * @param {string} [base] préfixe de chemin (« ../ » depuis l'appli parents)
 */
export function avatarVisual(id, base = '') {
  const key = portraitKey(id);
  if (!key) return document.createTextNode(id || '🦊');
  const img = h('img.av-img', { src: base + portraitUrl(key), alt: '', width: 96, height: 96, decoding: 'async', draggable: 'false' });
  img.addEventListener('error', () => img.replaceWith(document.createTextNode('🦊')), { once: true });
  return img;
}

/**
 * Sélecteur d'avatar : onglets de collections + grille (boutons radio accessibles) + aperçu.
 * @param {string} selected avatar actuel
 * @param {(id: string) => void} onPick
 * @param {{ extraEmojis?: string[] }} [opts] avatars emoji débloqués en plus (boutique)
 */
export function avatarPicker(selected, onPick, opts = {}) {
  let current = selected;
  const emojis = [...new Set([...EMOJI_AVATARS, ...(opts.extraEmojis || [])])];
  const tabs = [...AVATAR_COLLECTIONS.map((c) => ({ id: c.id, name: c.name, emoji: c.emoji, ids: c.items.map((p) => `p:${p.key}`) })),
    { id: 'emoji', name: 'Emojis', emoji: '😀', ids: emojis }];
  let tab = tabs.some((t) => t.id === avatarCollection(selected)) ? avatarCollection(selected) : tabs[0].id;

  const preview = h('div.av-preview', { 'aria-live': 'polite' });
  const tabBar = h('div.chips.av-tabs', { role: 'tablist', 'aria-label': 'Collections d’avatars' });
  const grid = h('div.av-grid', { role: 'radiogroup', 'aria-label': 'Avatars' });

  const renderPreview = () => preview.replaceChildren(
    h('span.avatar-jersey.big', { role: 'img', 'aria-label': `Avatar ${avatarName(current)}` }, avatarVisual(current)),
    h('div', h('small.muted', 'Ton avatar'), h('strong', avatarName(current))));
  const renderTabs = () => tabBar.replaceChildren(...tabs.map((t) => h('button.chip', {
    type: 'button', role: 'tab', 'aria-selected': String(t.id === tab), class: t.id === tab ? 'selected' : '',
    onclick: () => { tab = t.id; renderTabs(); renderGrid(); },
  }, `${t.emoji} ${t.name}`)));
  const renderGrid = () => grid.replaceChildren(...tabs.find((t) => t.id === tab).ids.map((id) => {
    const on = id === current;
    return h('button.avatar-pick', {
      type: 'button', role: 'radio', 'aria-checked': String(on), 'aria-label': avatarName(id), title: avatarName(id),
      class: `${on ? 'selected' : ''} ${portraitKey(id) ? 'portrait' : ''}`,
      onclick: () => { current = id; onPick(id); renderPreview(); renderGrid(); },
    }, avatarVisual(id));
  }));
  renderPreview(); renderTabs(); renderGrid();
  return h('div.av-picker', preview, tabBar, grid);
}
