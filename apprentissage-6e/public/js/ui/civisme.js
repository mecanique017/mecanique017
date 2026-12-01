// Matière Civisme : carte « Distinctions civiques » (modules validés, badges, récompenses) et rappel des aides.
import { h } from './dom.js';
import { ico } from './icons3d.js';
import { getState } from '../core/state.js';
import { BADGES, CIVIC_TOTAL } from '../core/gamification.js';
import { COIN_RULES, VALIDATION } from '../core/wallet.js';
import { CIVISME_CHAPTERS } from '../content/civisme/index.js';

const CIVIC_BADGES = ['civisme-premier', 'bons-reflexes', 'civisme-mediateur', 'civisme-ambassadeur'];

export function civicCard() {
  const s = getState();
  const done = CIVISME_CHAPTERS.filter((c) => s.validatedModules.includes(c.id));
  return h('section.card.civic-card',
    h('h2', '🏅 Distinctions civiques'),
    h('p', `Modules validés : `, h('strong', `${done.length} / ${CIVIC_TOTAL}`), ` · mises en situation réussies : `, h('strong', String(s.stats.situations || 0))),
    h('div.mbar', h('i', { style: { width: `${Math.round((done.length / CIVIC_TOTAL) * 100)}%` } })),
    h('ul.civic-badges', CIVIC_BADGES.map((id) => {
      const b = BADGES.find((x) => x.id === id);
      const got = s.badges.includes(id);
      return h('li', { class: got ? 'got' : 'locked' }, ico(got ? b.emoji : '🔒'), h('div', h('strong', b.name), h('small.muted', b.desc)));
    })),
    h('p.small.muted', `🪙 Un module est validé avec ${Math.round(VALIDATION.ratio * 100)} % de bonnes réponses du premier coup (au moins ${VALIDATION.minQuestions} questions) : +${COIN_RULES.moduleFirstValidation} pièces la première fois, +${COIN_RULES.moduleRevalidation} ensuite. Chaque mise en situation réussie du premier coup : +${COIN_RULES.situation}. Les pièces sont virtuelles : aucun argent réel, jamais.`),
    h('div.civic-help', { role: 'note' },
      h('strong', '🆘 Besoin d’aide ?'),
      h('span', ' Parle à un adulte de confiance (parent, professeur, CPE, infirmier·ère). Harcèlement ou cyberharcèlement : '), h('strong', '3018'), h('span', ' (gratuit et confidentiel). Enfant en danger : '), h('strong', '119'), h('span', '.')));
}
