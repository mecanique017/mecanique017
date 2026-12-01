// Tableau de bord « Ma progression » (élève) : activité, maîtrise par matière, erreurs fréquentes,
// révisions espacées et défi du jour. Graphiques accessibles (tableau équivalent pour les lecteurs d'écran).
import { h, mount } from './dom.js';
import { getState, notion, activityLog, frequentErrors, dueReviewItems, reviewItems, dailyChallenge, currentStreak } from '../core/state.js';
import { allChapters, getChapter } from '../core/generator.js';
import { SUBJECTS } from '../content/index.js';
import { todayKey, addDays } from '../core/utils.js';
import { masteryLabel } from '../core/gamification.js';
import { isFoot } from '../core/theme.js';

const dayLabel = (d) => new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' });
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

/** Histogramme accessible : barres visuelles + tableau masqué lu par VoiceOver. */
function barChart(caption, rows, unitLabel) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  const total = rows.reduce((a, r) => a + r.value, 0);
  return h('figure.chart',
    h('div.week-bars', { class: rows.length > 7 ? 'dense' : '', role: 'img', 'aria-label': `${caption} : ${total} ${unitLabel} au total.` },
      rows.map((r) => h('div.week-bar', { 'aria-hidden': 'true' },
        h('div.bar-col', h('i', { style: { height: Math.round((r.value / max) * 100) + '%' } })),
        h('small', r.short), rows.length <= 7 ? h('small.muted', String(r.value)) : null))),
    h('figcaption.sr-only', caption),
    h('table.sr-only', h('caption', caption), h('tbody', rows.map((r) => h('tr', h('th', { scope: 'row' }, r.label), h('td', `${r.value} ${unitLabel}`))))));
}

export function viewProgression(app) {
  const s = getState();
  const log = activityLog();
  const t = todayKey();
  const days = Array.from({ length: 14 }, (_, i) => addDays(t, -13 + i));
  const rows = days.map((d) => ({ label: dayLabel(d), short: d.slice(8), value: log[d]?.answered || 0 }));
  const tot = days.reduce((a, d) => ({ answered: a.answered + (log[d]?.answered || 0), correct: a.correct + (log[d]?.correct || 0), ms: a.ms + (log[d]?.ms || 0) }), { answered: 0, correct: 0, ms: 0 });
  const chapters = allChapters();
  const subjects = SUBJECTS.filter((x) => !x.onlyFoot || isFoot());
  const errs = frequentErrors(5);
  const due = dueReviewItems();
  const all = reviewItems();
  const ch = dailyChallenge();
  const chRows = days.slice(-7).map((d) => ({ label: dayLabel(d), short: dayLabel(d).split(' ')[0], value: ch.history?.[d] || 0 }));

  mount(app,
    h('a.back', { href: '#/succes' }, '← Mes succès'),
    h('h1.page-title', '📈 Ma progression'),
    h('section.card',
      h('h2', 'Mes 14 derniers jours'),
      h('div.kpis',
        h('div.kpi', h('b', String(tot.answered)), h('span', 'exercices')),
        h('div.kpi', h('b', tot.answered ? pct(tot.correct, tot.answered) + ' %' : '—'), h('span', 'de réussite')),
        h('div.kpi', h('b', `${Math.round(tot.ms / 60000)} min`), h('span', 'de travail')),
        h('div.kpi', h('b', `🔥 ${currentStreak()}`), h('span', 'jours d’affilée'))),
      barChart('Exercices faits chaque jour (14 derniers jours)', rows, 'exercices')),
    h('section.card',
      h('h2', '📚 Ma maîtrise par matière'),
      h('ul.subject-progress', subjects.map((sub) => {
        const list = chapters.filter((c) => c.subject === sub.id);
        if (!list.length) return null;
        const started = list.filter((c) => notion(c.id).attempts > 0);
        const avg = list.length ? Math.round(list.reduce((a, c) => a + notion(c.id).mastery, 0) / list.length) : 0;
        const best = [...started].sort((a, b) => notion(b.id).mastery - notion(a.id).mastery)[0];
        const weak = [...started].sort((a, b) => notion(a.id).mastery - notion(b.id).mastery)[0];
        return h('li',
          h('div.sp-head', h('a', { href: `#/matiere/${sub.id}` }, `${sub.emoji} ${sub.name}`), h('span.small.muted', `${started.length} / ${list.length} chapitres · ${avg} %`)),
          h('div.mbar', { role: 'progressbar', 'aria-valuenow': String(avg), 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': `Maîtrise en ${sub.name}` }, h('i', { style: { width: avg + '%', background: sub.color || '' } })),
          started.length ? h('p.small', best ? `💪 Point fort : ${best.title} (${masteryLabel(notion(best.id).mastery, 1)})` : '', weak && weak !== best ? ` · 🎯 À travailler : ${weak.title}` : '') : null);
      }))),
    h('section.card',
      h('h2', '🎯 Mes erreurs les plus fréquentes'),
      errs.length
        ? h('ol.list', errs.map((e) => { const c = getChapter(e.chapterId); return h('li', h('span', `${e.notion}${c ? ` — ${c.emoji} ${c.title}` : ''}`), h('span.pill', `${e.count} erreur${e.count > 1 ? 's' : ''}`), c ? h('a.btn.ghost.small-btn', { href: `#/jouer/${c.id}?src=review` }, 'S’entraîner') : null); }))
        : h('p.muted', 'Pas encore d’erreur enregistrée : lance-toi !'),
      h('p', `🔁 Révisions espacées : ${due.length} erreur${due.length > 1 ? 's' : ''} à revoir aujourd’hui sur ${all.length} en attente.`),
      due.length ? h('a.btn.primary', { href: '#/jouer/__revoir' }, 'Revoir mes erreurs maintenant') : null),
    h('section.card',
      h('h2', '⚡ Défi du jour'),
      h('p', ch.plays ? `Meilleur score aujourd’hui : ${ch.best}${ch.rewarded ? ' · bonus gagné ✅' : ''}` : 'Pas encore joué aujourd’hui : 60 secondes pour répondre au maximum de questions !'),
      barChart('Meilleur score au défi du jour (7 derniers jours)', chRows, 'bonnes réponses'),
      h('a.btn.primary', { href: '#/jouer/__defi' }, '⚡ Jouer au défi du jour')),
  );
}
