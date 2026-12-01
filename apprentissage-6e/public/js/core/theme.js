// Thème « mode foot » : même appli, même pédagogie, habillage football.
// Les fonctions lisent le réglage dans la progression (settings.theme === 'foot').
import { getState } from './state.js';
import { levelInfo, BADGES } from './gamification.js';

export const isFoot = () => getState().settings.theme === 'foot';

const FOOT_LEVELS = ['District', 'Régional', 'National', 'Ligue 2', 'Ligue 1', 'Coupe d’Europe', 'Ligue des champions', 'Ballon d’or'];

/** Unité des points : XP, ou « points » (comme au classement) en mode foot. */
export const unit = (n) => (isFoot() ? `${n} point${Math.abs(n) > 1 ? 's' : ''}` : `${n} XP`);
export const unitShort = () => (isFoot() ? 'points' : 'XP');
export const buts = (n) => `${n} but${n > 1 ? 's' : ''}`;

/** Niveau affiché : « Niveau 3 · Détective des mots » ou division de foot. */
export function levelView(xp) {
  const lv = levelInfo(xp);
  if (!isFoot()) return { ...lv, chip: `Niv. ${lv.level}`, label: `${lv.title} · niveau ${lv.level}` };
  const div = FOOT_LEVELS[Math.min(lv.level - 1, FOOT_LEVELS.length - 1)];
  return { ...lv, title: div, chip: `🏆 ${div}`, label: `Division : ${div}` };
}

// Noms des badges version foot (trophées).
const FOOT_BADGES = {
  'premier-pas': ['⚽', 'Premier but'], 'serie-parfaite': ['🧤', 'Match parfait'], 'cinq-parfaites': ['🏅', 'Saison parfaite'],
  perseverant: ['💪', 'Jamais abattu'], 'flamme-3': ['🔥', '3 matchs sans défaite'], 'flamme-7': ['🛡️', '7 matchs sans défaite'],
  'xp-100': ['🥉', '100 points'], 'xp-500': ['🥈', '500 points'], 'xp-1500': ['🥇', '1 500 points'], maitrise: ['©️', 'Capitaine'],
  explorateur: ['🧭', 'Joue à tous les postes'], revision: ['📺', 'Vérifié par la VAR'], dictee: ['📣', 'Oreille de l’arbitre'],
  createur: ['📋', 'Entraîneur'], objectif: ['🎯', 'Objectif atteint'], matheux: ['🧠', 'Stratège'], scientifique: ['🏃', 'Préparateur physique'],
  polyvalent: ['🌍', 'Joueur complet'], 'sang-froid': ['🥅', 'Sang-froid'], victoire: ['🏟️', 'Victoire !'], mission: ['🗓️', 'Objectif du coach atteint'], diplome: ['🎓', 'Diplôme d’entraîneur'], ecrivain: ['🎙️', 'Commentateur'], eclair: ['⚡', 'Contre-attaque éclair'], centurion: ['💯', '100 sélections'],
};
export function badgeView(b) {
  if (!isFoot() || !FOOT_BADGES[b.id]) return b;
  const [emoji, name] = FOOT_BADGES[b.id];
  return { ...b, emoji, name };
}
export const badgesView = () => BADGES.map(badgeView);

const PRAISE_FOOT = ['BUUUUT ! ⚽', 'Quelle frappe !', 'En pleine lucarne !', 'Petit pont réussi !', 'Le public est debout !', 'Golazo !', 'Imparable !'];
const RETRY_FOOT = ['Sur le poteau !', 'Juste à côté !', 'Tir contré, retente ta chance !', 'Presque ! Recadre ta frappe.'];
const LEARN_FOOT = ['Le gardien a arrêté celui-là… mais tu vas marquer le prochain !', 'Même les champions ratent des tirs : on analyse et on repart !', 'L’entraîneur t’explique, et on y retourne !'];
const r = (a) => a[Math.floor(Math.random() * a.length)];
export const footPhrase = { praise: () => r(PRAISE_FOOT), retry: () => r(RETRY_FOOT), learn: () => r(LEARN_FOOT) };

/** Applique (ou retire) l'habillage foot sur la page. */
export function applyTheme() {
  document.documentElement.classList.toggle('theme-foot', isFoot());
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isFoot() ? '#1e8e3e' : '#0a4a9c');
}
