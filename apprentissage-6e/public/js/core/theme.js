// Habillage de l'appli : libellés des points, niveaux et badges, couleur de la barre du navigateur.
import { levelInfo, BADGES } from './gamification.js';

/** Unité des points : « 12 XP ». */
export const unit = (n) => `${n} XP`;
export const unitShort = () => 'XP';

/** Niveau affiché : « Niv. 3 » et « Détective des mots · niveau 3 ». */
export function levelView(xp) {
  const lv = levelInfo(xp);
  return { ...lv, chip: `Niv. ${lv.level}`, label: `${lv.title} · niveau ${lv.level}` };
}

/** Badge tel qu'affiché (point d'extension pour des habillages futurs). */
export const badgeView = (b) => b;
export const badgesView = () => BADGES.map(badgeView);

/** Couleur de la barre du navigateur (bleu du logo CAP Études). */
export function applyTheme() {
  document.documentElement.classList.remove('theme-foot'); // ancien habillage retiré
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#0a4a9c');
}
