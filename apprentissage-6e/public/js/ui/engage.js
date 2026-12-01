// Interface d'engagement : avatar personnalisé, choix de la classe (collège → lycée), série avec gels,
// quêtes du jour et de la semaine, boutique (pièces gagnées en révisant), ligue hebdomadaire.
import { h, mount, toast, confetti } from './dom.js';
import { ico } from './icons3d.js';
import {
  getState, quests, claimQuest, buyItem, equipItem, setGrade, league, streakInfo, level,
} from '../core/state.js';
import { SHOP, shopItem, TIERS, TIER_EMOJI, weekProgress, MAX_FREEZES } from '../core/rewards.js';
import { GRADES, CYCLES, gradeInfo } from '../content/index.js';
import { jerseyOf } from '../core/missions.js';
import { avatarVisual } from './avatar-picker.js';
import { avatarName, isPortrait } from '../content/avatars.js';

const coinsLabel = (n) => `${n} pièce${n > 1 ? 's' : ''}`;

// ─── Avatar personnalisé ─────────────────────────────────────────────────────
/** Avatar avec tenue (anneau coloré), accessoire et badge équipés. */
export function avatarEl(big = false) {
  const s = getState();
  const eq = s.avatar?.equipped || {};
  const tenue = shopItem(eq.tenue)?.visual || jerseyOf(s.profile.jersey).css;
  const acc = shopItem(eq.accessoire)?.visual;
  const badge = shopItem(eq.badge)?.visual;
  const id = s.avatar?.base || s.profile.avatar;
  return h('span.avatar-jersey', { class: `${big ? 'big' : ''} ${isPortrait(id) ? 'has-portrait' : ''}`, style: { '--jersey': tenue }, role: 'img', 'aria-label': `Avatar ${avatarName(id)}` },
    avatarVisual(id),
    acc ? h('span.av-acc', { 'aria-hidden': 'true' }, acc) : null,
    badge ? h('span.av-badge', { 'aria-hidden': 'true' }, badge) : null);
}
/** Titre équipé (ex. « Génie des maths »), ou null. */
export function equippedTitle() {
  return shopItem(getState().avatar?.equipped?.titre)?.visual || null;
}
/** Thème visuel équipé → attribut data-skin sur <html> (couleurs vérifiées AA dans styles.css). */
export function applySkin() {
  const skin = shopItem(getState().avatar?.equipped?.theme)?.visual || '';
  if (skin) document.documentElement.dataset.skin = skin; else delete document.documentElement.dataset.skin;
}

// ─── Classe : collège → lycée ─────────────────────────────────────────────────
/** Sélecteur Collège / Lycée puis classe (boutons accessibles, aria-pressed). */
export function gradePicker(onChange) {
  const current = getState().profile.grade || '6e';
  return h('div.grade-picker', { role: 'group', 'aria-label': 'Ma classe' },
    CYCLES.map((cy) => h('div.grade-cycle',
      h('span.grade-cycle-label', cy.label),
      h('div.grade-chips', GRADES.filter((g) => g.cycle === cy.id).map((g) => h('button.chip.grade-chip', {
        type: 'button', 'aria-pressed': String(g.id === current), class: g.id === current ? 'selected' : '',
        onclick: () => { setGrade(g.id); toast(`Classe : ${g.label} ✅`, 'ok'); onChange?.(); },
      }, g.label))))));
}
export const gradeLabel = () => gradeInfo(getState().profile.grade).label;

// ─── Série et gels ────────────────────────────────────────────────────────────
export function streakCard() {
  const st = streakInfo();
  const shields = Array.from({ length: MAX_FREEZES }, (_, i) => h('span.shield', { class: i < st.freezes ? 'on' : '', 'aria-hidden': 'true' }, '🧊'));
  return h('section.card.streak-card', { 'aria-label': 'Ma série' },
    h('div.streak-main',
      h('span.streak-flame', { 'aria-hidden': 'true' }, st.count ? '🔥' : '🌑'),
      h('div',
        h('strong', st.count ? `${st.count} jour${st.count > 1 ? 's' : ''} d’affilée` : 'Pas encore de série'),
        h('small.muted', st.protectedDays ? `🧊 Ta série est protégée (${st.protectedDays} jour${st.protectedDays > 1 ? 's' : ''} couvert${st.protectedDays > 1 ? 's' : ''} par un gel) : joue aujourd’hui pour la continuer !` : `Record : ${st.best} jour${st.best > 1 ? 's' : ''}`))),
    h('div.streak-shields', { title: 'Gels de série', 'aria-label': `${st.freezes} gel${st.freezes > 1 ? 's' : ''} de série sur ${MAX_FREEZES}` }, shields,
      h('small.muted', 'Un gel protège ta série si tu oublies un jour. Gagne-les avec les quêtes.')));
}

// ─── Quêtes ───────────────────────────────────────────────────────────────────
function questRow(q, rerender) {
  const done = q.progress >= q.target;
  const pct = Math.round((q.progress / q.target) * 100);
  const reward = `+${q.reward.xp} XP · +${q.reward.coins} 🪙${q.reward.freezes ? ' · +1 🧊' : ''}`;
  return h('li.quest', { class: q.claimed ? 'claimed' : done ? 'ready' : '' },
    ico(q.claimed ? '✅' : q.emoji),
    h('div',
      h('strong', q.title),
      h('div.mbar.thin', { role: 'progressbar', 'aria-valuenow': String(Math.min(q.progress, q.target)), 'aria-valuemin': '0', 'aria-valuemax': String(q.target), 'aria-label': q.title }, h('i', { style: { width: pct + '%' } })),
      h('small.muted', `${Math.min(q.progress, q.target)} / ${q.target} · ${reward}`)),
    done && !q.claimed ? h('button.btn.primary.small-btn', { type: 'button', onclick: () => {
      const r = claimQuest(q.id);
      if (!r) return;
      confetti(40);
      toast(`🎁 +${q.reward.xp} XP, +${q.reward.coins} pièces${r.freezes ? `, +${r.freezes} gel de série 🧊` : ''}`, 'ok', 4500);
      rerender();
    } }, 'Récupérer') : null);
}
export function questsCard() {
  const box = h('section.card.quests-card');
  const render = () => {
    const q = quests();
    mount(box,
      h('div.section-head', h('h2', '🎯 Quêtes du jour'), h('small.muted', 'Les 3 réussies = +1 🧊')),
      h('ul.quest-list', q.daily.map((x) => questRow(x, render))),
      h('details.weekly-quests', { open: q.weekly.some((x) => x.progress >= x.target && !x.claimed) || undefined },
        h('summary', '📆 Quêtes de la semaine'),
        h('ul.quest-list', q.weekly.map((x) => questRow(x, render)))));
  };
  render();
  return box;
}

// ─── Ligue ────────────────────────────────────────────────────────────────────
export function leagueCard() {
  const lg = league();
  const rank = lg.entries.findIndex((e) => e.me) + 1;
  return h('a.card.todo-row.league-card', { href: '#/ligue' },
    ico(TIER_EMOJI[lg.tier]),
    h('div', h('strong', `Ligue ${TIERS[lg.tier]} · ${rank}${rank === 1 ? 'er' : 'e'} sur ${lg.entries.length}`),
      h('small.muted', lg.lastResult === 'promu' ? '🎉 Promu(e) la semaine dernière !' : rank <= 3 ? 'Zone de promotion : garde ta place !' : 'Les 3 premiers montent de ligue dimanche soir.')),
    h('span.chev', '›'));
}
export function viewLeague(app) {
  const lg = league();
  const left = Math.max(0, Math.ceil((1 - weekProgress()) * 7));
  const n = lg.entries.length;
  mount(app,
    h('a.back', { href: '#/' }, '← Accueil'),
    h('section.card.league-head',
      h('span.big-emoji', { 'aria-hidden': 'true' }, TIER_EMOJI[lg.tier]),
      h('div', h('h1', `Ligue ${TIERS[lg.tier]}`),
        h('p.muted', `Fin de la semaine dans ${left} jour${left > 1 ? 's' : ''}. Les 3 premiers montent en ligue ${TIERS[Math.min(lg.tier + 1, TIERS.length - 1)]}, les 3 derniers descendent.`),
        lg.lastResult ? h('p', lg.lastResult === 'promu' ? '🎉 Bravo, tu as été promu(e) !' : lg.lastResult === 'relegue' ? '💪 Nouvelle ligue, nouveau départ : à toi de remonter !' : '👍 Tu t’es maintenu(e) dans ta ligue.') : null)),
    h('ol.leaderboard', { 'aria-label': 'Classement de la semaine' }, lg.entries.map((e, i) => h('li', {
      class: [e.me ? 'me' : '', i < 3 ? 'up' : '', i >= n - 3 ? 'down' : ''].join(' ').trim(),
    }, h('span.rank', String(i + 1)), h('span.lb-avatar', { 'aria-hidden': 'true' }, avatarVisual(e.avatar)), h('span.lb-name', e.me ? `${e.name} (toi)` : e.name), h('span.lb-xp', `${e.xp} XP`)))),
    h('p.small.muted', 'Les autres joueurs de ta ligue sont simulés par l’application (aucune donnée n’est partagée) : leur score avance au fil de la semaine, comme de vrais adversaires.'));
}

// ─── Boutique ─────────────────────────────────────────────────────────────────
const CATEGORIES = [
  ['accessoire', '🎩 Accessoires'], ['tenue', '👕 Tenues'], ['avatar', '🦸 Avatars'], ['badge', '🏅 Badges'], ['titre', '🏷️ Titres'], ['theme', '🎨 Thèmes'],
];
const RARITY = { commun: 'Commun', rare: 'Rare', epique: 'Épique', legendaire: 'Légendaire' };

function itemVisual(it) {
  if (it.category === 'tenue') return h('span.swatch', { style: { background: it.visual }, 'aria-hidden': 'true' });
  if (it.category === 'titre') return h('span.title-chip', it.visual);
  if (it.category === 'theme') return h('span.skin-swatch', { 'data-skin-preview': it.visual, 'aria-hidden': 'true' });
  return h('span.big-emoji', { 'aria-hidden': 'true' }, it.visual);
}

export function viewShop(app, tab = 'accessoire', onChange = () => {}) {
  const s = getState();
  const lvl = level();
  const eq = s.avatar.equipped;
  const items = SHOP.filter((i) => i.category === tab);
  const title = equippedTitle();
  mount(app,
    h('a.back', { href: '#/succes' }, '← Mes succès'),
    h('section.card.shop-head',
      avatarEl(true),
      h('div', h('h1', '🛍️ Boutique'),
        title ? h('p.title-chip', title) : null,
        h('p', h('strong.coins', `🪙 ${coinsLabel(s.coins)}`), h('span.muted', ` · niveau ${lvl}`)),
        h('p.small.muted', 'Tout est gratuit : les pièces se gagnent en révisant (bonnes réponses, séries, quêtes, défi du jour).'))),
    h('a.card.todo-row.creator-cta', { href: '#/avatar' }, h('span.emoji', '🧑‍🎨'), h('div', h('strong', 'Créateur d’avatar'), h('small.muted', 'Tenues, lunettes, couvre-chefs, bijoux et décors pour ton avatar personnalisé')), h('span.chev', '›')),
    h('div.chips.shop-tabs', { role: 'tablist', 'aria-label': 'Catégories' }, CATEGORIES.map(([id, label]) => h('a.chip', {
      href: `#/boutique/${id}`, role: 'tab', 'aria-selected': String(id === tab), class: id === tab ? 'selected' : '',
    }, label))),
    h('ul.shop-grid', items.map((it) => {
      const owned = s.inventory.includes(it.id);
      const equipped = it.category === 'avatar' ? s.avatar.base === it.visual : eq[it.category] === it.id;
      const locked = lvl < it.level;
      return h('li.shop-item', { class: `${it.rarity} ${equipped ? 'equipped' : ''}` },
        itemVisual(it),
        h('strong', it.name),
        h('small.muted', `${RARITY[it.rarity]}${locked ? ` · niveau ${it.level}` : ''}`),
        owned
          ? h('button.btn.small-btn', { type: 'button', class: equipped ? 'secondary' : 'primary', 'aria-pressed': String(equipped), onclick: () => { equipItem(it.id); applySkin(); onChange(); viewShop(app, tab, onChange); } }, equipped ? (it.category === 'tenue' || it.category === 'avatar' ? 'Équipé ✓' : 'Retirer') : 'Équiper')
          : h('button.btn.primary.small-btn', { type: 'button', disabled: locked || s.coins < it.price || undefined, onclick: () => {
            const r = buyItem(it.id);
            if (!r.ok) return toast(r.reason, 'warn');
            confetti(30); toast(`${it.name} ajouté(e) à ton inventaire 🎉`, 'ok');
            equipItem(it.id); applySkin(); onChange(); viewShop(app, tab, onChange);
          } }, it.price ? `🪙 ${it.price}` : 'Gratuit'));
    })));
}
