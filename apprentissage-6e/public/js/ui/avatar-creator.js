// 🧑‍🎨 Créateur d'avatar : l'élève compose un avatar qui lui ressemble (traits gratuits) et l'équipe
// avec des tenues et accessoires achetés grâce aux pièces gagnées en révisant. Essayage libre avant achat ;
// l'avatar validé est enregistré dans le profil (code compact) et s'affiche partout.
import { h, mount, toast, confetti } from './dom.js';
import { getState, level, buyAvatarItems, saveCustomAvatar, setAvatar } from '../core/state.js';
import { FIELDS, GROUPS, DEFAULT_CONFIG, normalizeConfig, decodeConfig, missingItems, isOwned, randomConfig, PORTRAIT_PRESETS } from '../content/avatar-builder.js';
import { avatarById } from '../content/avatars.js';
import { renderAvatar } from './avatar-render.js';
import { avatar3D } from './avatar3d.js';

/** Zoom des miniatures selon le réglage (viewBox) : visage pour les traits, buste pour les tenues. */
const ZOOM = {
  eyes: '62 80 76 34', eyeColor: '62 80 76 34', brows: '62 72 76 34', nose: '72 88 56 40', mouth: '70 108 60 34',
  face: '35 30 130 135', marks: '50 60 100 80', facial: '50 92 100 72', earrings: '40 80 120 60', glasses: '55 72 90 50',
  neck: '45 120 110 80', outfit: '0 90 200 110', outfitColor: '0 90 200 110',
};
const coin = (n) => `🪙 ${n}`;

export function viewAvatarCreator(app, { onSaved } = {}) {
  const s = getState();
  const saved = s.avatarConfig || decodeConfig(s.avatar?.base) || null;
  const initial = normalizeConfig(saved || DEFAULT_CONFIG);
  let draft = { ...initial };
  let group = 'modeles'; // onglet « Modèles » : les portraits 3D en premier

  const previewBox = h('div.ac-preview');
  // Mobile : mini-aperçu collant au-dessus des options (toucher = remonter vers l'aperçu et le bouton Enregistrer).
  const mini = h('button.ac-mini', { type: 'button', 'aria-label': 'Voir l’aperçu et enregistrer', onclick: () => previewBox.scrollIntoView({ behavior: 'smooth', block: 'start' }) });
  const status = h('div.ac-status', { 'aria-live': 'polite' });
  const panel = h('div.ac-panel');
  const tabs = h('div.chips.ac-groups', { role: 'tablist', 'aria-label': 'Parties de l’avatar' });
  const coinsChip = h('span.ac-coins');

  const lvl = () => level();
  const refresh = () => { renderPreview(); renderStatus(); renderPanel(); };
  const choose = (field, option) => { draft = { ...draft, [field]: option }; refresh(); };

  function renderPreview() {
    previewBox.replaceChildren(avatar3D(draft, { size: 220, title: 'Aperçu de ton avatar' }));
    const m = renderAvatar(draft, { size: 52 }); m.setAttribute('aria-hidden', 'true'); mini.replaceChildren(m);
  }
  function renderStatus() {
    const st = getState();
    coinsChip.textContent = `${coin(st.coins)} pièces`;
    const missing = missingItems(draft, st.inventory, st.badges);
    const total = missing.reduce((a, m) => a + m.price, 0);
    const locked = missing.filter((m) => m.level > lvl() || m.badge);
    const changed = JSON.stringify(draft) !== JSON.stringify(normalizeConfig(st.avatarConfig || {})) || !st.avatarConfig;
    const saveBtn = h('button.btn.primary.big', { type: 'button', disabled: !changed && !missing.length ? true : null, onclick: save },
      missing.length ? `Acheter et enregistrer (${coin(total)})` : '💾 Enregistrer mon avatar');
    if (locked.length || total > st.coins) saveBtn.disabled = true;
    status.replaceChildren(
      missing.length ? h('div.ac-cart',
        h('strong', '🛒 À acheter pour cet avatar :'),
        h('ul', missing.map((m) => h('li', m.badge ? `${m.label} — 🏅 se débloque avec une distinction de Civisme` : `${m.label} — ${coin(m.price)}${m.level > lvl() ? ` · 🔒 niveau ${m.level}` : ''}`))),
        locked.length ? h('p.small.error', locked.some((m) => m.badge) ? 'Certains objets se gagnent en validant les modules de Civisme : ils ne s’achètent pas.' : `Certains objets se débloquent à un niveau plus élevé (tu es niveau ${lvl()}).`)
          : total > st.coins ? h('p.small.error', `Il te manque ${total - st.coins} pièces. Gagne-les en réussissant tes exercices et tes quêtes !`) : null)
        : h('p.small.muted', changed ? 'Tout est à toi : enregistre pour l’utiliser partout.' : '✅ C’est ton avatar actuel.'),
      h('div.actions', saveBtn));
  }
  function save() {
    const st = getState();
    const needed = missingItems(draft, st.inventory, st.badges);
    if (needed.length) {
      const total = needed.reduce((a, m) => a + m.price, 0);
      if (!confirm(`Acheter ${needed.length} objet${needed.length > 1 ? 's' : ''} pour ${total} pièces ?`)) return;
      const r = buyAvatarItems(draft);
      if (!r.ok) { toast(r.reason, 'warn'); refresh(); return; }
      confetti();
    }
    const r = saveCustomAvatar(draft);
    if (!r.ok) { toast(r.reason, 'warn'); return; }
    toast('Avatar enregistré ✅ Il s’affiche maintenant partout.', 'ok');
    onSaved?.();
    refresh();
  }

  function optionTile(field, o) {
    const st = getState();
    const owned = isOwned(field.id, o.id, st.inventory, st.badges);
    const earned = !!o.badge;
    const tooLow = !owned && !earned && (o.level || 1) > lvl();
    const on = draft[field.id] === o.id;
    const label = `${o.label}${owned ? '' : earned ? ' (distinction de Civisme)' : ` (${o.price} pièces${tooLow ? `, niveau ${o.level}` : ''})`}`;
    const tag = !owned ? h('span.ac-price', { class: tooLow || earned ? 'locked' : '' }, earned ? '🏅 Distinction' : tooLow ? `🔒 Niv. ${o.level}` : coin(o.price)) : earned ? h('span.ac-price.earned', '🏅') : null;
    if (field.color) {
      return h('button.ac-swatch', { type: 'button', 'aria-pressed': String(on), 'aria-label': label, title: label, style: { '--sw': o.color }, onclick: () => choose(field.id, o.id) }, tag);
    }
    const mini = renderAvatar({ ...draft, [field.id]: o.id }, { size: 72, title: o.label });
    if (ZOOM[field.id]) mini.setAttribute('viewBox', ZOOM[field.id]);
    mini.setAttribute('aria-hidden', 'true');
    return h('button.ac-option', { type: 'button', 'aria-pressed': String(on), 'aria-label': label, title: label, onclick: () => choose(field.id, o.id) },
      h('span.ac-thumb', mini), h('span.ac-label', o.label), tag);
  }
  /** Onglet « Modèles » : chaque portrait sert de point de départ (ou peut être utilisé tel quel). */
  function portraitsPanel() {
    const current = getState().avatar?.base;
    return h('section.ac-field',
      h('h3', 'Partir d’un portrait'),
      h('p.small.muted', 'Touche « M’en inspirer » : l’avatar reprend sa coiffure, ses couleurs et sa tenue, puis tu modifies ce que tu veux. Ou garde le portrait tel quel.'),
      h('div.ac-portraits', Object.keys(PORTRAIT_PRESETS).map((id) => {
        const a = avatarById(`p:${id}`);
        if (!a) return null;
        const inUse = current === `p:${id}`;
        return h('div.ac-portrait',
          h('img', { src: a.src, alt: '', loading: 'lazy', width: 96, height: 96 }),
          h('strong', a.label),
          h('button.btn.secondary.small', { type: 'button', onclick: () => { draft = normalizeConfig({ ...DEFAULT_CONFIG, background: draft.background, ...PORTRAIT_PRESETS[id] }); group = 'visage'; refresh(); previewBox.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast(`Avatar inspiré de « ${a.label} » : personnalise-le !`, 'ok'); } }, '✨ M’en inspirer'),
          h('button.btn.ghost.small', { type: 'button', disabled: inUse || null, onclick: () => { setAvatar(`p:${id}`); toast(`Portrait « ${a.label} » choisi ✅`, 'ok'); onSaved?.(); refresh(); } }, inUse ? '✅ Utilisé' : 'Utiliser tel quel'));
      })));
  }
  function renderPanel() {
    tabs.replaceChildren(...[{ id: 'modeles', label: 'Portraits', emoji: '🧑' }, ...GROUPS].map((g) => h('button.chip', {
      type: 'button', role: 'tab', 'aria-selected': String(g.id === group), class: g.id === group ? 'selected' : '',
      onclick: () => { group = g.id; renderPanel(); },
    }, `${g.emoji} ${g.label}`)));
    if (group === 'modeles') { panel.replaceChildren(portraitsPanel()); return; }
    panel.replaceChildren(...FIELDS.filter((f) => f.group === group).map((f) => h('section.ac-field',
      h('h3', f.label),
      h('div', { class: f.color ? 'ac-swatches' : 'ac-options', role: 'group', 'aria-label': f.label }, f.options.map((o) => optionTile(f, o))))));
  }

  mount(app,
    h('a.back', { href: '#/profil' }, '← Mon profil'),
    h('div.ac-head', h('h1.page-title', '🧑‍🎨 Créateur d’avatar'), coinsChip),
    h('p.muted', 'Crée un avatar qui te ressemble : les traits du visage, la peau et les cheveux sont gratuits. Les tenues et accessoires s’achètent avec les pièces gagnées grâce à tes bons résultats. Essaie tout ce que tu veux avant d’acheter !'),
    h('div.ac-layout',
      h('section.card.ac-stage',
        previewBox,
        h('div.actions.center',
          h('button.btn.secondary', { type: 'button', onclick: () => { draft = { ...randomConfig(), background: draft.background, outfit: draft.outfit, outfitColor: draft.outfitColor }; refresh(); } }, '🎲 Au hasard'),
          h('button.btn.ghost', { type: 'button', onclick: () => { draft = normalizeConfig(getState().avatarConfig || initial); refresh(); } }, '↩️ Annuler les changements')),
        status),
      h('section.card.ac-editor', h('div.ac-editor-head', mini, tabs), panel)));
  refresh();
}
